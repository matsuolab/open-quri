// 秘密の文字列（ChatGPT の資格情報など）を 1 つ、中身を見ずに OS の鍵で暗号化してファイルに保存する。クラウドのトークン（cloud-auth.ts）と同じ safeStorage を使い、キーチェーンの確認を 1 つにまとめる
import type { SafeStorage } from "electron";
import fs from "node:fs";
import path from "node:path";

export class SecretFile {
  private current: string | null = null;
  // 読めなかったときに要求のたびにキーチェーンの確認を出し続けないよう、保存したものは起動後に一度だけ読む
  private loaded = false;
  private state: SecretStorage = "ok";

  constructor(
    private readonly file: string,
    private readonly encryption: Pick<SafeStorage, "encryptString" | "decryptString">,
  ) {}

  load(): string | null {
    if (this.loaded) return this.current;
    this.loaded = true;
    if (!fs.existsSync(this.file)) return null;
    try {
      this.current = this.encryption.decryptString(fs.readFileSync(this.file));
    } catch (error) {
      console.error(`[secret-file] ${path.basename(this.file)} を読めませんでした`, error);
      this.state = "unreadable";
    }
    return this.current;
  }

  // 暗号化できないときは平文で残さず、アプリを閉じるまでメモリにだけ持つ
  save(value: string): void {
    this.loaded = true;
    this.current = value;
    const temporary = `${this.file}.tmp`;
    try {
      // 途中で落ちても前のものが壊れないよう、別の名前で書いてから置き換える
      fs.writeFileSync(temporary, this.encryption.encryptString(value), { mode: 0o600 });
      fs.renameSync(temporary, this.file);
      this.state = "ok";
    } catch (error) {
      console.error(`[secret-file] ${path.basename(this.file)} を保存できませんでした`, error);
      this.state = "unsaved";
      // 前のものを残すと、次に起動したときに古い値（使い捨ての更新用トークンなど）を読んでしまう
      fs.rmSync(temporary, { force: true });
      fs.rmSync(this.file, { force: true });
    }
  }

  delete(): void {
    this.loaded = true;
    this.current = null;
    this.state = "ok";
    fs.rmSync(this.file, { force: true });
  }

  storage(): SecretStorage {
    return this.state;
  }
}
