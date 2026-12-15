# プロトタイプ(Claude のアーティファクト)で使う

UI を変えるときは、動くプロトタイプをアーティファクトで作って合意してから実装する。そのときの土台がこのリポジトリ。

1. リポジトリを取ってくる(`git clone https://github.com/kurazuuuuuu/krz-tech-design-system`)。読むのは `docs/` と、必要なら `css/` の該当部分だけ。見本の HTML や `dist/krz.css` を丸ごと読まない。
2. ページは `<link rel="stylesheet" href="krz.css">` で読み、書体は Google Fonts の `<link>`([usage.md](usage.md))。ページの `<style>` にはそのページだけの並べ方を書き、部品は class を使う。
3. 公開はファイルから(`publish_files`): `index.html` と、このリポジトリの `dist/krz.css` を `krz.css` として、JS を使うなら `js/krz.js` を `krz.js` として一緒に出す。CSS の中身は会話に通さない。
4. アーティファクトの閲覧画面は `<html>` の色の指定を強く上書きするので、ライトとダークは閲覧画面に合わせて切り替わる。ライトに固定するときはページの `<style>` に `html:root, html:root[data-theme] { color-scheme: light !important; }` と書く(`!important` が無いと効かない)。ダークは `data-theme="dark"` を付けた要素の中で見せる。

アーティファクトが読める CDN は `cdn.jsdelivr.net/npm/` などで、`/gh/` は読めない。npm に公開すれば `<link>` 1 行で済むようになる(まだしていない)。

見本そのものを更新するときは `pnpm showcase`(`.showcase/` に 3 ファイルができる)して、見本のアーティファクトに `publish_files` で出し直す。
