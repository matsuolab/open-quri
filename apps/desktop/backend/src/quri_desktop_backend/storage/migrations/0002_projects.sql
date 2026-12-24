-- 学ぶ人が自分のテーマに取り組むための箱。講座の会話などは、どのプロジェクトにも属さないままでよい。
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT NOT NULL UNIQUE,
    theme TEXT NOT NULL,
    -- まだ決まっていなければ NULL
    goal TEXT,
    created_at TEXT NOT NULL
);

ALTER TABLE threads ADD COLUMN project_id INTEGER REFERENCES projects(id);
