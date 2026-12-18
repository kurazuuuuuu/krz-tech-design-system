# 使い方

## アプリ(Vite など)

Git の依存として入れる。タグかコミットを必ず固定する。

```sh
pnpm add github:kurazuuuuuu/krz-tech-design-system#v0.1.0
```

```ts
import "krz-tech-design-system/krz.css";          // トークン + 土台 + 部品 + 文章
import { trackScrolling, glassScroll, busySpin } from "krz-tech-design-system/js/krz.js"; // 任意
```

個別に読むときは `krz-tech-design-system/css/tokens.css` などを使う(層には入らない)。

## ふつうの HTML

jsDelivr の GitHub 配信が使える(公開リポジトリなので)。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/kurazuuuuuu/krz-tech-design-system@v0.1.0/dist/krz.css">
```

Claude のアーティファクトは `cdn.jsdelivr.net/gh/` を読めない。[prototypes.md](prototypes.md) のとおりファイルとして同梱する。

## 書体

CSS には入れていない。`<head>` に次を置く(`css/fonts.css` を @import しても同じ。こちらは遅くなる)。

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:ROND,wght@0..100,100..900&family=Zen+Maru+Gothic:wght@500;700;900&family=Poppins:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap">
```

## ライトとダーク

既定はライト。切り替えは `<html>` の `data-theme`(`light` / `dark` / `auto`)か、`<meta name="color-scheme" content="light dark">`(`dark` ならダーク)。`data-theme` は要素にも付けられ、その中だけ切り替わる。片方のときだけ出すものは `.if-light` / `.if-dark`。

## 上書き

`dist/krz.css` は全体を `@layer krz.tokens, krz.base, krz.components, krz.prose, krz.site` に入れてある。使う側の層のない CSS は、詳細度に関係なく必ず勝つ。トークンを変えるときは自分の CSS で `:root { --color-primary: … }` と書けばよい。アプリ固有のトークン(Deck のサイドバーの色など)はアプリ側に置く。

## サイトとアプリ

既定はサイト(ポートフォリオ)に合わせてある: 本文 16px・行間 1.7、スクロールバーはミントのレールに緑のつまみ。アプリ(Deck)は詰めて使う。

```css
:root { --text-body: 15px; --leading: 1.6; }
```

```html
<html class="sb-auto">  <!-- スクロール中だけバーを出す。trackScrolling() と組み合わせる -->
```

## 文字の大きさ

部品の文字は `calc(Npx * var(--ts, 1))`。`:root { --ts: 1.1 }` で全体を拡大できる。

## JS(任意)

| 関数 | すること |
| --- | --- |
| `trackScrolling()` | `<html class="sb-auto">` のとき、スクロール中と端に寄ったときだけバーを出す |
| `glassScroll(el)` | `.gscroll` の続きがある側に `more-*` を付けてフェードさせる。戻り値で止める |
| `busySpin(el, n)` | `.busy-spin` の中にドット絵の輪を作る |
| `reveal()` | `[data-reveal]` が画面に入ったら `.is-revealed` を付ける |
| `resolve(el)` | 再表示した要素に Resolve(`.resolve`)を頭から再生し、終わったら外す |
| `crownSvg()` | ポートフォリオの王冠の SVG 文字列を返す |
