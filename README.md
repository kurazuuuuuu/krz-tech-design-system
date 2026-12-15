# krz-tech-design-system

![見本の最初の画面](docs/images/hero.png)

krz-tech のプロジェクト(Deck、ポートフォリオ、artifacts、プロトタイプ)で共通に使うデザインシステム。トークン、CSS、部品の class、小さな JS をまとめている。アプリ(Deck)の部品と、サイト(ポートフォリオ)の斜めの帯や節の見出しの両方を持つ。

- 見本: https://claude.ai/artifact/88nYoacbSb3ETDi2mmUPyT(`showcase/index.html` から作る)
- 使い方: [docs/usage.md](docs/usage.md)
- トークン: [docs/tokens.md](docs/tokens.md)
- 部品: [docs/components.md](docs/components.md)
- 文字と書き方のルール: [docs/writing.md](docs/writing.md)
- プロトタイプ(Claude のアーティファクト)での使い方: [docs/prototypes.md](docs/prototypes.md)
- 変更の仕方: [docs/contributing.md](docs/contributing.md)
- エージェント向けのスキル: [skills/krz-tech-design/SKILL.md](skills/krz-tech-design/SKILL.md)

## 見本

| アプリの部品 | サイトの形 |
| --- | --- |
| ![ボタン、入力、チップ](docs/images/components.png) | ![斜めの節、見出し、カード、フッター](docs/images/site.png) |
| ![色のトークン(左がライト、右がダーク)](docs/images/color.png) | ![ダークの部品](docs/images/dark.png) |

画像は `pnpm screenshots` で見本から撮り直す。

## ライセンス

コードと CSS は [MIT](LICENSE)。書体(Doto、Poppins、Zen Maru Gothic、JetBrains Mono)は同梱せず Google Fonts から読み込む。どれも SIL Open Font License 1.1。
