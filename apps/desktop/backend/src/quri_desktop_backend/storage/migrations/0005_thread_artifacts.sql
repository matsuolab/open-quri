-- 会話で作った教材。会話が属するプロジェクトの教材として見せる。教材そのものは artifacts/ のフォルダに置く。
CREATE TABLE thread_artifacts (
    -- 教材のフォルダの名前（UUID）
    artifact_id TEXT PRIMARY KEY,
    thread_id INTEGER NOT NULL REFERENCES threads(id)
);
