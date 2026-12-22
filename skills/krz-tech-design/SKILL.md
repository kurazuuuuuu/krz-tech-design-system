---
name: krz-tech-design
description: krz-tech のプロジェクト(Deck、ポートフォリオ、artifacts、プロトタイプのアーティファクト)で画面や部品を作る・直すときに使う。共通デザインシステム kurazuuuuuu/krz-tech-design-system の CSS と class を土台にし、差分だけ書く。
---

# krz-tech のデザインシステムで UI を作る

正本は公開リポジトリ https://github.com/kurazuuuuuu/krz-tech-design-system 。見本は https://claude.ai/artifact/88nYoacbSb3ETDi2mmUPyT 。

## 手順

1. リポジトリを取ってくる: `git clone --depth 1 https://github.com/kurazuuuuuu/krz-tech-design-system /tmp/krz-ds`(取れなければ `gh api repos/kurazuuuuuu/krz-tech-design-system/contents/<path>`)。
2. 読むのは `docs/writing.md` と `docs/components.md`、必要なら `docs/tokens.md` だけ。`css/` は使う部品の該当行を grep で見る。`dist/krz.css` や見本の HTML、古い design-system.html / screens.html を丸ごと読まない(トークンの無駄)。
3. 部品はリポジトリの class をそのまま使う(`.btn.primary` `.chip.ai` `.dd-menu` `.sheet` など)。ページ固有の CSS は並べ方だけにし、色・余白・角丸は必ずトークン(`var(--color-…)` `var(--space-…)` `var(--radius-…)`)で書く。足りない部品は自分の CSS に書き、汎用なら後でリポジトリに足す提案をする。
4. プロトタイプのアーティファクトは `publish_files` で出す: `index.html` に加えて `/tmp/krz-ds/dist/krz.css` を `krz.css`、JS を使うなら `/tmp/krz-ds/js/krz.js` を `krz.js` として同じ呼び出しで渡す。`<link rel="stylesheet" href="krz.css">` と Google Fonts の `<link>`(docs/usage.md)で読む。アーティファクトは `cdn.jsdelivr.net/gh/` を読めない。
5. アプリ(Vite)では `github:kurazuuuuuu/krz-tech-design-system#vX.Y.Z` を依存に入れ、`import "krz-tech-design-system/krz.css"`。CSS は `@layer krz.*` に入っているので、アプリの CSS が常に勝つ。

## 守ること

- 絵文字、見出しの下の飾りの概要文、標語を入れない。
- 画面の部品は英語、人が読む文(エラー、確認、説明、トースト)は日本語。見出し・項目名・日付・空の状態は Doto。日付は `yyyy-MM-dd`、今日は `Today`。
- 見本・プロトタイプ・テストには架空のサンプルだけ。実際のタスクやメモ、仕事の内容、本人の URL・アカウント・住所・通勤路線は入れない。
- 再表示される要素(読み込みや切り替えのあとに中身が出る、隠れていたものがまた出る)は Resolve(`.resolve`、JS なら `resolve(el)`)で出す。どこで使い、どこで使わないかは `docs/components.md` の「Resolve」。
- ライトとダークは `data-theme`(`light` / `dark` / `auto`)で切り替わる。新しい色は両方の値を `light-dark()` で決める。
- UI の変更はプロトタイプで合意してから実装する。デザインシステム自体を変えるときはリポジトリの docs/contributing.md に従い、`node scripts/build.mjs` で dist を作り直す。
