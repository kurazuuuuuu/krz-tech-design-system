# トークン

正本は [css/tokens.css](../css/tokens.css)。名前は「分類-用途」。色はすべて `light-dark(ライト, ダーク)`。見本の Color で両方を並べて見られる。

![色のトークン。左がライト、右がダーク](images/color.png)

![ダークの部品](images/dark.png)

| 分類 | 名前 | 使いどころ |
| --- | --- | --- |
| 本文 | `--text-body` `--leading` | 既定 16px / 1.7(サイト)。アプリは詰める |
| 書体 | `--font-body` `--font-latin` `--font-display` `--font-mono` `--doto` | 本文 / 英字・チップ / 見出し・項目名・日付(Doto) / コード。`--doto` は Doto の `font-variation-settings` |
| 地と面 | `--color-bg` `--color-bg-dot` `--color-surface` `--color-surface-focus` `--color-surface-mint` `--color-code-bg` | 画面の地(ドット柄)、カードや入力、薄いミントの面、コード |
| 緑 | `--color-primary` `--color-primary-light` `--color-primary-deep` `--color-primary-text` `--color-neon` | 主色、薄い緑、濃い緑(フォーカス)、緑の文字、ホバー |
| 文字と線 | `--color-ink` `--color-ink-sub` `--color-on-accent` `--color-border` `--color-rule` | 文字、控えめな文字、緑の上の文字、2px の枠、細い区切り |
| 反転 | `--color-invert-bg` `--color-invert-fg` | 選択中のセグメントやピル(濃い地にネオン) |
| 状態 | `--color-error*` `--color-info*` `--color-warn` | エラー、お知らせ、注意 |
| 節の地 | `--color-band-mint` `--color-band-white` | 斜めの節の地。背景を少し透かす |
| 斜め | `--deco-angle` `--section-cut` | 帯の傾き(-12deg)、節を斜めに切る深さ |
| 重ね | `--color-backdrop` `--color-busy` `--color-toast-bg` | ダイアログの後ろ、読み込み中、トースト |
| 影 | `--color-shadow-card` `--color-shadow-btn` `--shadow-card` `--shadow-card-hover` `--shadow-button` | ずらした影(カードは緑、ボタンは ink) |
| 優先度 | `--p0` 〜 `--p9` | 0 が最優先。数字は出さず濃さで見せる |
| 余白 | `--space-1` 〜 `--space-7` | 4, 8, 12, 16, 24, 32, 48px |
| 角丸 | `--radius-sm` `--radius-md` `--radius-card` `--radius-pill` | 6, 10, 14, 999px |
| 線 | `--border` | `2px solid var(--color-border)` |
| 動き | `--ease` `--ease-spring` `--ease-page` | 0.18s の変化、追加の弾み、画面の切り替え |

`--color-primary-rgb` `--color-ink-rgb` `--color-mint-rgb` `--color-surface-rgb` `--card-radius` `--card-shadow` などはポートフォリオの旧名。移行が済んだら消す。

ネイティブアプリ(SwiftUI / Kotlin)や Even G2 で使うときは、この表から JSON を作る(まだ無い)。
