"""チャットの AI が、学ぶ人の知識・スキルの状態を読み、理解度チェックを出すツールと、その使い方の指示

「できた」「まだ」を決めるのは、学ぶ人の回答からだけ。AI に、状態を書くツールは渡さない。
"""

import json
import random
from collections.abc import Awaitable, Callable, Sequence
from typing import Any, Literal
from uuid import UUID

from pydantic import BaseModel, Field
from pydantic_ai import RunContext
from pydantic_ai.exceptions import UnexpectedModelBehavior
from quri_chat_core.domain.value_objects.thread_id import ThreadId

from quri_desktop_backend.comprehension.repository import (
    CORRECT_ANSWERS_TO_CAN_DO,
    AlreadyAskedError,
    ComprehensionRepository,
    Question,
    SkillRecord,
    WrongChoice,
    same_text_key,
)
from quri_desktop_backend.comprehension.review import Rejected, review_questions
from quri_desktop_backend.project.repository import ProjectRepository

VISIBLE_COMPREHENSION_TOOLS = ("start_comprehension_check",)

MIN_QUESTIONS = 3
MAX_QUESTIONS = 5
MIN_WRONG_CHOICES = 2
MAX_WRONG_CHOICES = 3
MAX_SKILL_LENGTH = 100
MAX_TEXT_LENGTH = 300
MAX_CHOICE_LENGTH = 150
MAX_EXPLANATION_LENGTH = 500

COMPREHENSION_INSTRUCTIONS = f"""\
# 理解度チェック

学ぶ人がプロジェクトのゴールに必要な知識・スキルを身に付けているかを、選択式の問題で確かめる。問題は画面のカードに 1 問ずつ出て、学ぶ人がカードで答え、正誤と解説もカードに出る。教材がなくても、講座の範囲の外でもよい。

- 始めるのは、学ぶ人が理解度を確かめたい、問題を出してほしいと言ったときだけ。会話の様子から、分かっている・分かっていないと決めない。
- 始める前に、read_project でゴールと説明を、read_skills でこれまでの結果を読む。プロジェクトに入っていない会話では始められない。propose_project で案を出すか、ゴールを聞く。
- ゴールに届くまでに要る知識・スキルを洗い出し、先に要るものから 1 つか 2 つを選ぶ。status が not_yet のものがあれば、それを先に選ぶ。学ぶ人が範囲を指定したら、それに合わせる。
- 知識・スキルの名前（skill）は「〜できる」の形で、1 つのことだけを書く。read_skills にあるものは、name を一字も変えずに使う。変えると別のものとして記録される。
- start_comprehension_check に {MAX_QUESTIONS} 問を渡す。1 つの知識・スキルに、確かめ方の違う問題を 2 問以上作る。違う問題に続けて {CORRECT_ANSWERS_TO_CAN_DO} 回正解すると「できた」になる。
- カードを出したら、回答では、何を確かめるかを 1〜2 文で伝えるだけにする。問題、選択肢、正解、解説を回答に書かず、ヒントも出さない。
- 結果を聞かれたら read_skills を読んで答える。「まだ」の理由は mistakes を見て、どこを誤解していそうかを伝える。会話に残った結果や、自分の印象で答えない。

問題の作り方:

- 1 問で聞くのは 1 つのことだけ。用語の名前を当てさせず、意味、成り立つ条件、似たものとの違い、理由、具体的な場面での使い方を聞く。
- 問題文だけで、何についてのどんな条件の話かが分かるように書く。「〜でないものはどれか」と聞かない。
- 正しい選択肢は 1 つだけ。誤りの選択肢（wrong_choices）は {MIN_WRONG_CHOICES}〜{MAX_WRONG_CHOICES} 個で、学ぶ人がしやすい誤解を 1 つずつ元にして書き、その誤解を misconception に書く。条件しだいで正しくなるものは入れない。
- 選択肢は長さと言い回しをそろえ、正しいものだけを詳しくしない。「必ず」「すべて」のような強い言葉で、誤りだと分からせない。「分からない」は画面が足すので入れない。
- 解説（explanation）は 2〜3 文で、正しい理由を書く。選択肢は並べ替えて見せるので、番号や記号で指さない。
- 問題文、選択肢、解説は、学ぶ人の言葉で、飾りのない文で書く。Markdown と数式の記法は使えない（そのまま表示される）。
- 教材や手元のファイルの内容を問うなら、先にそれを読み、書いてあることに合わせる。事実に自信がないことは問わない。

status が "refused" なら、まだ何も出していない。message と rejected を見て、断られた問題を直すか作り替え、ほかの問題と一緒に渡し直す。2 回続けて断られたら、やめて、問題を用意できなかったことを伝える。
"""


class WrongChoiceInput(BaseModel):
    text: str = Field(description="誤りの選択肢")
    misconception: str = Field(description="これを選ぶ人がしている誤解")


class QuestionInput(BaseModel):
    skill: str = Field(description="確かめる知識・スキル。「〜できる」の形")
    text: str = Field(description="問題文")
    correct_choice: str = Field(description="ただ 1 つの正しい選択肢")
    wrong_choices: list[WrongChoiceInput]
    explanation: str = Field(description="正しい理由の解説")


RefusalReason = Literal[
    "no_project", "invalid_questions", "already_asked", "rejected", "not_reviewed"
]


class _Refused(Exception):
    """出さずに断る（理由のコードと、AI が読む文を結果に返す）"""

    def __init__(
        self, reason: RefusalReason, message: str, *, rejected: Sequence[Rejected] = ()
    ) -> None:
        super().__init__(message)
        self.reason = reason
        self.rejected = rejected


def _refusal(refused: _Refused) -> str:
    body: dict[str, Any] = {
        "status": "refused",
        "reason": refused.reason,
        "message": f"まだ出していません: {refused}",
    }
    if refused.rejected:
        body["rejected"] = [
            {"text": rejected.question.text, "reason": rejected.reason}
            for rejected in refused.rejected
        ]
    return json.dumps(body, ensure_ascii=False)


def _already_asked(texts: Sequence[str]) -> _Refused:
    return _Refused(
        "already_asked",
        "もう出した問題があります。違う問題に替えてください: "
        + json.dumps(list(texts), ensure_ascii=False),
    )


def _checked(name: str, text: str, limit: int) -> str:
    text = text.strip()
    if not text:
        raise _Refused("invalid_questions", f"{name}が空です。")
    if len(text) > limit:
        raise _Refused(
            "invalid_questions", f"{name}が長すぎます（{limit} 文字まで）。短くしてください。"
        )
    return text


def _to_question(given: QuestionInput) -> Question:
    """AI の渡した問題を確かめ、正しい選択肢を見せる位置を決める。AI に決めさせると、位置が偏るため"""
    if not MIN_WRONG_CHOICES <= len(given.wrong_choices) <= MAX_WRONG_CHOICES:
        raise _Refused(
            "invalid_questions",
            f"wrong_choices は {MIN_WRONG_CHOICES}〜{MAX_WRONG_CHOICES} 個にしてください。",
        )
    question = Question(
        skill=" ".join(_checked("skill", given.skill, MAX_SKILL_LENGTH).split()),
        text=_checked("問題文", given.text, MAX_TEXT_LENGTH),
        correct_choice=_checked("選択肢", given.correct_choice, MAX_CHOICE_LENGTH),
        wrong_choices=tuple(
            WrongChoice(
                text=_checked("選択肢", choice.text, MAX_CHOICE_LENGTH),
                misconception=_checked("misconception", choice.misconception, MAX_TEXT_LENGTH),
            )
            for choice in given.wrong_choices
        ),
        correct_position=random.randrange(len(given.wrong_choices) + 1),
        explanation=_checked("解説", given.explanation, MAX_EXPLANATION_LENGTH),
    )
    if len(set(question.choices)) != len(question.choices):
        raise _Refused("invalid_questions", f"同じ選択肢が 2 つあります: {question.text}")
    return question


def _mistakes(record: SkillRecord) -> list[dict[str, str | None]]:
    """「まだ」の理由になっている、最後の回答の誤り。「分からない」なら misconception は null"""
    return [
        {
            "question": asked.question.text,
            "misconception": None
            if asked.answer is None or asked.answer.selected is None
            else asked.question.misconception_of(asked.answer.selected),
        }
        for asked in record.answered[-CORRECT_ANSWERS_TO_CAN_DO:]
        if not asked.is_correct
    ]


def _status(record: SkillRecord) -> Literal["can_do", "not_yet", "not_answered"]:
    if not record.answered:
        return "not_answered"
    return "can_do" if record.can_do else "not_yet"


class ComprehensionTools:
    """thread_id の会話のプロジェクトだけを扱う。どの会話かはコードが決め、AI には選ばせない"""

    def __init__(
        self, *, repo: ComprehensionRepository, projects: ProjectRepository, thread_id: ThreadId
    ) -> None:
        self._repo = repo
        self._projects = projects
        self._thread_id = thread_id

    def read_skills(self) -> str:
        """この会話のプロジェクトで、理解度チェックで問題を出した知識・スキルと、いまの状態を読む。status は can_do（できた）、not_yet（まだ）、not_answered（問題を出したが、まだ答えていない）。asked は、もう出した問題で、同じ問題は出せない。"""
        project = self._projects.find_of_thread(self._thread_id)
        if project is None:
            return json.dumps({"status": "no_project"})
        skills = [
            {
                "name": record.name,
                "status": _status(record),
                "mistakes": _mistakes(record),
                "asked": [asked.question.text for asked in record.asked],
            }
            for record in self._repo.skills_of_project(project.id)
        ]
        return json.dumps({"status": "found", "skills": skills}, ensure_ascii=False)

    async def start_comprehension_check(
        self, ctx: RunContext[Any], questions: list[QuestionInput]
    ) -> str:
        """理解度チェックの問題を画面に出す。出す前に、別の AI が正解を知らずに解き、正解が 1 つに決まらない問題を除く。

        Args:
            questions: 出す問題（3〜5 問。除かれることがあるので、5 問渡す）
        """
        try:
            passed = await self._reviewed(ctx, self._drafts(questions))
            check_id = self._repo.ask(self._thread_id, passed)
        except AlreadyAskedError as error:
            # 確かめている間に、同時に呼ばれたツールや、ほかの会話が同じ問題を出した
            return _refusal(_already_asked(error.texts))
        except _Refused as refused:
            return _refusal(refused)
        return json.dumps(
            {
                "status": "asked",
                "check_id": str(check_id),
                "skills": list(dict.fromkeys(question.skill for question in passed)),
                "question_count": len(passed),
            },
            ensure_ascii=False,
        )

    def _drafts(self, given: Sequence[QuestionInput]) -> list[Question]:
        project = self._projects.find_of_thread(self._thread_id)
        if project is None:
            raise _Refused(
                "no_project",
                "この会話はまだプロジェクトに入っていません。propose_project で案を出してください。",
            )
        if not MIN_QUESTIONS <= len(given) <= MAX_QUESTIONS:
            raise _Refused(
                "invalid_questions", f"{MIN_QUESTIONS}〜{MAX_QUESTIONS} 問を渡してください。"
            )
        questions = [_to_question(question) for question in given]
        if len({same_text_key(question.text) for question in questions}) != len(questions):
            raise _Refused("invalid_questions", "同じ問題が 2 つあります。")
        asked = self._asked_texts(project.id)
        repeated = [q.text for q in questions if same_text_key(q.text) in asked]
        if repeated:
            raise _already_asked(repeated)
        return questions

    def _asked_texts(self, project_id: UUID) -> set[str]:
        return {
            same_text_key(asked.question.text)
            for record in self._repo.skills_of_project(project_id)
            for asked in record.asked
        }

    async def _reviewed(
        self, ctx: RunContext[Any], questions: Sequence[Question]
    ) -> list[Question]:
        try:
            rejected = await review_questions(questions, model=ctx.model, usage=ctx.usage)
        except UnexpectedModelBehavior as error:
            raise _Refused(
                "not_reviewed", "問題を確かめられませんでした。同じ問題で、もう一度試してください。"
            ) from error
        removed = [item.question for item in rejected]
        passed = [question for question in questions if question not in removed]
        if len(passed) < MIN_QUESTIONS:
            raise _Refused(
                "rejected",
                f"出せる問題が {len(passed)} 問しか残りませんでした。",
                rejected=rejected,
            )
        return passed


def comprehension_tools(
    *, repo: ComprehensionRepository, projects: ProjectRepository, thread_id: ThreadId
) -> list[Callable[..., Awaitable[str] | str]]:
    tools = ComprehensionTools(repo=repo, projects=projects, thread_id=thread_id)
    return [tools.read_skills, tools.start_comprehension_check]
