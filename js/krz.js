// 部品を動かす小さな関数。フレームワークなしで使える。どれも任意
// import { trackScrolling, glassScroll, busySpin } from "krz-tech-design-system/js/krz.js";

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
