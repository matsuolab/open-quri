"""AI が会話の中に出した理解度チェックを読み、問題に答える API（デスクトップ版だけの API）"""

from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request, status
from py_models.generated.desktop_models import (
    AnswerCheckQuestionRequest,
    CheckAnswer,
    CheckedSkill,
    CheckQuestion,
    ErrorResponse,
)
from py_models.generated.desktop_models import ComprehensionCheck as ComprehensionCheckModel

from quri_desktop_backend.comprehension.repository import (
    AskedQuestion,
    ComprehensionCheck,
    ComprehensionRepository,
    UnknownChoiceError,
)

router = APIRouter(prefix="/v1/comprehension-checks", tags=["comprehension-checks"])


def _comprehension_repo(request: Request) -> ComprehensionRepository:
    return request.app.state.comprehension_repo


ComprehensionRepoDep = Annotated[ComprehensionRepository, Depends(_comprehension_repo)]

_NOT_FOUND = {404: {"model": ErrorResponse, "description": "理解度チェックか問題が存在しない"}}


def _question(asked: AskedQuestion) -> CheckQuestion:
    question = asked.question
    return CheckQuestion(
        id=asked.id,
        text=question.text,
        choices=list(question.choices),
        answer=None
        if asked.answer is None
        else CheckAnswer(
            selected=asked.answer.selected,
            correct=question.correct_position,
            explanation=question.explanation,
        ),
    )


def _response(check: ComprehensionCheck | None) -> ComprehensionCheckModel:
    if check is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Comprehension check not found"
        )
    return ComprehensionCheckModel(
        id=check.id,
        questions=[_question(asked) for asked in check.questions],
        skills=[
            CheckedSkill(
                id=skill.id, name=skill.name, status="can_do" if skill.can_do else "not_yet"
            )
            for skill in check.skills
        ],
    )


@router.get("/{check_id}", responses=_NOT_FOUND)
def get_comprehension_check(check_id: UUID, repo: ComprehensionRepoDep) -> ComprehensionCheckModel:
    return _response(repo.get(check_id))


@router.post("/{check_id}/questions/{question_id}/answer", responses=_NOT_FOUND)
def answer_check_question(
    check_id: UUID,
    question_id: UUID,
    request: AnswerCheckQuestionRequest,
    repo: ComprehensionRepoDep,
) -> ComprehensionCheckModel:
    try:
        return _response(repo.answer(check_id, question_id, request.selected))
    except UnknownChoiceError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail="selected: 選択肢にない位置です",
        ) from exc
