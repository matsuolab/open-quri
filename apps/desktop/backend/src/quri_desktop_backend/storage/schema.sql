-- 移行（migrations/）をすべて当てた後の DB の形。今の形を一か所で読むためのもので、アプリは読まない。
-- 移行を足したら、ここも同じ形に直す（tests/test_migrations.py が、移行を当てた DB と形を比べる）。

CREATE TABLE threads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL DEFAULT '',
    scope TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    -- 現在表示中の枝の末端 sequence（内部 id）。空スレッドだけが NULL。
    current_leaf_sequence_id INTEGER REFERENCES sequences(id),
    -- 属するプロジェクト。どれにも属さなければ NULL。
    project_id INTEGER REFERENCES projects(id)
);

CREATE TABLE sequences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    thread_id INTEGER NOT NULL REFERENCES threads(id),
    trace_steps TEXT,
    created_at TEXT NOT NULL,
    -- メッセージ編集バージョン分岐のツリー構造（FK は内部 id・自己参照）。
    -- parent: 直前のやりとり。同じ親を持つ sequence 同士が編集による兄弟バージョン。
    -- active_child: その分岐点で最後に開いた子（ページ位置の保持）。
    parent_sequence_id INTEGER REFERENCES sequences(id),
    active_child_sequence_id INTEGER REFERENCES sequences(id),
    updated_at TEXT
);

CREATE TABLE messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    sequence_id INTEGER NOT NULL REFERENCES sequences(id),
    role TEXT NOT NULL,
    content TEXT NOT NULL DEFAULT '',
    citations TEXT,
    msg_references TEXT,
    sent_at TEXT NOT NULL,
    feedback_type TEXT
);

-- 回答配信後のメモリ更新を、会話と同じDB・トランザクションで追跡する。
CREATE TABLE memory_pending (
    thread_id TEXT PRIMARY KEY,
    revision INTEGER NOT NULL,
    delivered_sequence_id INTEGER,
    failures INTEGER NOT NULL DEFAULT 0
);

CREATE TRIGGER memory_thread_changed
AFTER UPDATE OF current_leaf_sequence_id, title ON threads
WHEN NEW.current_leaf_sequence_id IS NOT OLD.current_leaf_sequence_id
     OR NEW.title IS NOT OLD.title
BEGIN
    INSERT INTO memory_pending (thread_id, revision) VALUES (NEW.external_id, 1)
    ON CONFLICT(thread_id) DO UPDATE SET revision=revision+1, failures=0;
END;

-- 学ぶ人がゴールに向けて取り組む学習のまとまり。講座の会話などは、どのプロジェクトにも属さないままでよい。
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    -- まだ決まっていなければ NULL
    goal TEXT,
    -- 取り組みに固有の背景などを書いた Markdown。なければ NULL
    description TEXT,
    created_at TEXT NOT NULL
);

-- AI が会話の中に出した、プロジェクトの案。学ぶ人が受け入れるまで、プロジェクトは作らない。
CREATE TABLE project_proposals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    thread_id INTEGER NOT NULL REFERENCES threads(id),
    title TEXT NOT NULL,
    -- まだ決まっていなければ NULL
    goal TEXT,
    -- 取り組みに固有の背景などを書いた Markdown。なければ NULL
    description TEXT,
    dismissed INTEGER NOT NULL DEFAULT 0 CHECK (dismissed IN (0, 1)),
    -- 受け入れて作ったプロジェクト。まだ受け入れていなければ NULL
    project_id INTEGER UNIQUE REFERENCES projects(id),
    created_at TEXT NOT NULL,
    CHECK (dismissed = 0 OR project_id IS NULL)
);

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
