# 変更の仕方

- 正本は `css/*.css`。直したら `node scripts/build.mjs` で `dist/krz.css` を作り直し、両方をコミットする。`node scripts/build.mjs --check` で古くないか調べられる。
- 部品やトークンを足したら `showcase/index.html` に見本を足し、`docs/components.md` か `docs/tokens.md` の表も直す。
- 見た目が変わったら `pnpm screenshots` で docs/images/ の画像も撮り直す(Playwright が要る)。
- 見た目が変わる変更は、見本のアーティファクトで見せて合意してから入れる。
- コミットと PR のタイトルは `feat:` `fix:` `docs:` などの接頭辞のあとに日本語。
- 版は `package.json` の `version` とタグ `vX.Y.Z` をそろえる。使う側はタグで固定するので、class 名やトークン名を変える・消すときは版の上の桁を上げ、旧名をしばらく残す。
- 使う側(krz-deck、krz-tech-portfolio)の切り替えは、それぞれのリポジトリの PR で行う。
