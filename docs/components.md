# 部品

アプリ(Deck)の部品とサイト(ポートフォリオのトップと artifacts)の形の両方を持つ。アプリの部品の class 名は Deck と同じ。状態は `aria-pressed` `aria-selected` `aria-expanded` `aria-current` `data-p` で表し、見た目だけのクラスを増やさない。すべての例は見本(README のリンク)で動く。

![ボタン、入力、チップ](images/components.png)

| 部品 | class | メモ |
| --- | --- | --- |
| 面 | `.sheet` | 2px の枠、角丸 14、緑のずらした影 |
| ボタン | `.btn` `.btn.primary` `.btn.ink` `.btn.danger` `.btn.danger.solid` `.btn.small` `.ibtn` | 高さ 44(small は 36)。`a.btn` も可。アイコンだけなら `.ibtn` と `aria-label` |
| セグメント | `.seg > button[aria-pressed]` | 表示の切り替え(List / Card / Compact など) |
| ピル | `.pills > .pill[aria-pressed]` | 絞り込み。押されている間は反転 |
| 入力 | `.field > .input` `.input.search` `.input.date` `.input.err` + `.err-msg` | 文字は 16px(iOS で拡大されない) |
| チェック | `input.chk[type=checkbox]` | 22px。押せる範囲を広げるときは `.hit` で包む |
| チップ | `.chip` `.do` `.now` `.over` `.ai` `.tag` | 日付は中に `.date`。作成者は `@Name`、エージェントは `.ai` |
| プルダウン | `.dd > .dd-btn[aria-expanded] + .dd-menu > .dd-opt[aria-selected]` | OS 標準の select は使わない。`.left` `.up` で開く向き。開閉は `.dd-enter-*` / `.dd-leave-*` |
| 優先度 | `.pri[data-p]` `.prisel > button.pri[data-p][aria-pressed]` `.prisel-lbl` | `data-p` は 0〜9 |
| ガラスのフェード | `.gwrap > .gscroll.y` + `.glass.t` `.glass.b`(横は `.x` と `.l` `.r`) | 続きがある側だけぼかす。`glassScroll()` が `more-*` を付ける。編集欄とプレビューには付けない |
| トースト | `.toaster > .toast(.info / .error) > .text .act .x` | 文は日本語。`.act` は Undo など |
| 確認 | `dialog.confirm > .confirm-body > h2, p, .confirm-actions` | `showModal()` で開く。`window.confirm` は使わない |
| 読み込み | `.busy > .busy-spin` `.skel` `.skel-text` | サーバーを待つ操作だけ画面を暗くし、中身を待つ所はスケルトン。大きさは 8 の倍数 |
| 空 | `.empty` | Doto で短く(No Tasks など) |
| 記事カード | `.cards > li > .card` `.media(.ink)` `header` `.excerpt` `.card-tags` `a.card-link` | ポートフォリオの artifacts。カード全体を 1 つのリンクにする |
| 文章 | `.prose` `.table-scroll` `.code-block` + `.copy-code` | Markdown を HTML にしたもの |
| 文字 | `.doto` `.date` `.logo` `.note` `.sr-only` | |
| 並べ | `.inner` `.row` `.stack` | 幅 1100 の中央寄せ、横並び、縦並び |
| 動き | `.item-in`、keyframes `item-in` `item-out` | View Transitions の追加・削除にも使う |
| 再表示 | `.resolve`、`resolve(el)` | Resolve。再表示される要素は必ずこれで出す([下のルール](#resolve再表示の動き)) |

## サイトの形(css/site.css と、部品のサイト向けの版)

![斜めの節、見出し、カード、フッター](images/site.png)

| 部品 | class | メモ |
| --- | --- | --- |
| 斜めの節 | `.slant` + `.bg-mint` / `.bg-white` / `.bg-primary`、最後は `.slant.end` | 続けて置くと境目が斜めに重なる。深さは `--section-cut` |
| 頭の帯 | `.masthead` | artifacts の緑の帯。下だけ斜め |
| 節の見出し | `.section-heading > .num, div > h2 + p, svg.crown` | 番号と英語の見出しは Doto、日本語の小見出し。王冠は `crownSvg()`。出るとき太さと丸みが変わる |
| ヒーロー | `.hero-title` `.deco-band` `.deco-dots` `.sticker` `.scroll-cue` | 帯の傾きは `--deco-angle` |
| 押せるカード | `.card.pad.press` / `a.card` | ホバーで押し込む。画像に `.slide-band` を入れるとホバーで斜めの帯が流れ込む |
| 小さなタグ | `.chips > .chip.soft` | 技術名など |
| 札 | `.badge` `.primary` `.neon` `.mint` | Doto の小さな pill(MAIN、AWARD など) |
| 項目と値 | `dl.spec > div > dt + dd` | 項目名は Doto、点線で区切る |
| ボタン | `.btn.lift` `.ibtn.lg` | 連絡先や「もっと見る」、SNS の丸いリンク |
| リンク | `.link` | 下線が伸びる |
| フッター | `.site-footer` か `.slant.end.bg-primary`、`.to-top` | |
| 動き | `[data-reveal]` + `reveal()`、`.progress-bar` | スクロールで出る、読んだ位置の帯 |

## Resolve(再表示の動き)

再表示される要素は Resolve を再生する。Resolve は、8px の粗い画素がばらばらの順に点いて像が定まる動き(ピクセレート解除)。320ms で 5 段。画素の形のマスクを切り替えるだけなので軽く、再生中も押したり入力したりできる。

再生するとき:

- 読み込みや再取得が終わり、スケルトン・空・エラーから中身に変わるとき
- タブや表示の切り替え、選び直しで、同じ場所の中身が入れ替わるとき
- 隠れていた要素(閉じていたパネル、オフラインで出せなかった部分など)がまた出るとき

再生しないとき(ほかの動きを使う):

- 中身が変わらない再取得(定期の更新など)。同じものを点滅させない
- 一覧に 1 件足す・消す: `.item-in`、`item-out`
- スクロールで初めて画面に入る: `[data-reveal]`
- メニュー、確認、トーストの開閉: それぞれの動き
- 入力中の文字や、ドラッグなど手で動かしている最中のもの

使い方:

- 出す瞬間に `.resolve` を付け、再生が終わったら外す(付けっぱなしだと次に再生されない)。JS では `resolve(el)` が付け直しと外すのをする。
- Vue などでは「準備できた(false から true)」「中身の鍵が変わった」ときに 320ms だけ class を付ける。
- 長さは `--resolve-duration` で変えられるが、既定の 320ms を使う。`prefers-reduced-motion: reduce` では再生しない。
- マスクは `scripts/resolve-mask.mjs` で作る。Deck と Player の `.px-in`(`lib/reveal.ts`)は同じ動きで、デザインシステムに切り替えるときに `.resolve` へ置き換える。
