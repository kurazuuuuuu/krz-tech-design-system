// 部品を動かす小さな関数。フレームワークなしで使える。どれも任意
// import { trackScrolling, glassScroll, busySpin, resolve } from "krz-tech-design-system/js/krz.js";

// スクロールバーをスクロール中と端に寄ったときだけ出す(<html class="sb-auto"> と組み合わせる)
export function trackScrolling(root = document) {
  const timers = new WeakMap();
  const EDGE = 18;
  root.addEventListener("scroll", (e) => {
    const el = e.target === document ? document.documentElement : e.target;
    if (!(el instanceof Element)) return;
    el.classList.add("scrolling");
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(() => el.classList.remove("scrolling"), 900));
  }, { capture: true, passive: true });
  let near = [];
  let frame = 0;
  root.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const next = [];
      for (let el = e.target instanceof Element ? e.target : null; el && el !== document.documentElement; el = el.parentElement) {
        const s = getComputedStyle(el);
        const y = el.scrollHeight > el.clientHeight && /auto|scroll/.test(s.overflowY);
        const x = el.scrollWidth > el.clientWidth && /auto|scroll/.test(s.overflowX);
        if (!x && !y) continue;
        const r = el.getBoundingClientRect();
        if ((y && e.clientX >= r.right - EDGE) || (x && e.clientY >= r.bottom - EDGE)) next.push(el);
      }
      for (const el of near) if (!next.includes(el)) el.classList.remove("sb-near");
      for (const el of next) el.classList.add("sb-near");
      near = next;
    });
  }, { passive: true });
}

// .gscroll の続きがある側に more-t / more-b / more-l / more-r を付ける。戻り値で監視をやめる
export function glassScroll(el) {
  const x = el.classList.contains("x");
  const update = () => {
    if (x) {
      el.classList.toggle("more-l", el.scrollLeft > 2);
      el.classList.toggle("more-r", el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    } else {
      el.classList.toggle("more-t", el.scrollTop > 2);
      el.classList.toggle("more-b", el.scrollTop + el.clientHeight < el.scrollHeight - 2);
    }
  };
  const ro = new ResizeObserver(update);
  const mo = new MutationObserver(update);
  ro.observe(el);
  mo.observe(el, { childList: true, subtree: true, characterData: true });
  el.addEventListener("scroll", update, { passive: true });
  update();
  return () => { ro.disconnect(); mo.disconnect(); el.removeEventListener("scroll", update); };
}

// .busy-spin の中に輪の画素を作る。n は格子の数(既定 12)
export function busySpin(el, n = 12) {
  const c = (n - 1) / 2;
  el.style.setProperty("--n", n);
  el.replaceChildren();
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const r = Math.hypot(x - c, y - c);
      if (r < n * 0.31 || r > n * 0.48) continue;
      const i = document.createElement("i");
      i.style.gridColumn = x + 1;
      i.style.gridRow = y + 1;
      i.style.setProperty("--t", (((Math.atan2(x - c, c - y) / (2 * Math.PI)) + 1) % 1).toFixed(3));
      el.append(i);
    }
  }
}

// [data-reveal] が画面に入ったら .is-revealed を付ける。同じ親の中では順に --reveal-index を振る
export function reveal(root = document) {
  const els = [...root.querySelectorAll("[data-reveal]")];
  const seen = new Map();
  for (const el of els) {
    const n = seen.get(el.parentElement) ?? 0;
    if (!el.style.getPropertyValue("--reveal-index")) el.style.setProperty("--reveal-index", n);
    seen.set(el.parentElement, n + 1);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-revealed");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -10% 0px" });
  for (const el of els) io.observe(el);
  return () => io.disconnect();
}

// 再表示した要素に Resolve(.resolve)を頭から再生する。終わったら class を外す。戻り値で途中でやめる
export function resolve(el) {
  el.classList.remove("resolve");
  void el.offsetWidth; // 付け直しても再生されるように、いったん描き直させる
  el.classList.add("resolve");
  const done = () => el.classList.remove("resolve");
  el.addEventListener("animationend", done, { once: true });
  return () => { el.removeEventListener("animationend", done); done(); };
}

// ポートフォリオの王冠(ドットで描いた輪郭)の SVG 文字列
export function crownSvg(className = "crown") {
  const cols = 29, rows = 10, peaks = [0, 14, 28];
  const top = (c) => Math.min(...peaks.map((p) => Math.abs(c - p)));
  let dots = "";
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++)
      if (r === top(c) || r === rows - 1 || (r > top(c) && (c === 0 || c === cols - 1)))
        dots += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r="0.46"/>`;
  return `<svg class="${className}" viewBox="0 0 ${cols} ${rows}" aria-hidden="true">${dots}</svg>`;
}
