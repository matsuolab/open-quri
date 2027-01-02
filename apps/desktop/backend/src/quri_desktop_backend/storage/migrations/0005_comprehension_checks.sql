-- プロジェクトのゴールに必要な知識・スキル。理解度チェックで問題を出したものだけを持つ。
CREATE TABLE skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    project_id INTEGER NOT NULL REFERENCES projects(id),
    -- 「〜できる」の形の名前。同じ知識・スキルへの回答を、この名前でまとめる
    name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE (project_id, name)
);

-- AI が会話の中に出した理解度チェック。
CREATE TABLE comprehension_checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    thread_id INTEGER NOT NULL REFERENCES threads(id),
    created_at TEXT NOT NULL
);

CREATE TABLE check_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    check_id INTEGER NOT NULL REFERENCES comprehension_checks(id),
    skill_id INTEGER NOT NULL REFERENCES skills(id),
    text TEXT NOT NULL,
    correct_choice TEXT NOT NULL,
    -- 誤りの選択肢と、それを選ぶ人がしている誤解（[{text, misconception}] の JSON）
    wrong_choices TEXT NOT NULL,
    -- 正しい選択肢を、誤りの選択肢の間のどこに見せるか（0 から）
    correct_position INTEGER NOT NULL CHECK (correct_position >= 0),
    explanation TEXT NOT NULL
);

-- 学ぶ人の回答。足すだけで、書き換えない。「できた」「まだ」は、ここから毎回求める。
CREATE TABLE check_answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id INTEGER NOT NULL UNIQUE REFERENCES check_questions(id),
    -- 選んだ選択肢の位置（0 から）。「分からない」なら NULL
    selected_position INTEGER CHECK (selected_position >= 0),
    answered_at TEXT NOT NULL
);
