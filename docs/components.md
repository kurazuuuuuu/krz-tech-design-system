# 部品

class 名は Deck と同じ。状態は `aria-pressed` `aria-selected` `aria-expanded` `aria-current` `data-p` で表し、見た目だけのクラスを増やさない。すべての例は見本(README のリンク)で動く。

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
