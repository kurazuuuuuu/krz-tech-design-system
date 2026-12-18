// Resolve のマスク(css/components.css の @keyframes resolve)を作る。8×8 画素の格子で、画素が固定の擬似乱数の順に点く。
// Deck と Player の .px-in と同じ並び(種 7)。node scripts/resolve-mask.mjs の出力を keyframes に貼る
const GRID = 8, FRAMES = 5;
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const order = Array.from({ length: GRID * GRID }, rand);
const lines = [];
for (let f = 0; f < FRAMES; f++) {
  let d = "";
  for (let y = 0; y < GRID; y++) {
    let x = 0;
    while (x < GRID) {
      if (order[y * GRID + x] < (f + 1) / (FRAMES + 1)) {
        let w = 1; while (x + w < GRID && order[y * GRID + x + w] < (f + 1) / (FRAMES + 1)) w++;
        d += `M${x} ${y}h${w}v1h-${w}z`; x += w;
      } else x++;
    }
  }
  const url = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8' shape-rendering='crispEdges'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")`;
  lines.push(`  ${f * 20}% { -webkit-mask-image: ${url}; mask-image: ${url}; }`);
}
console.log(lines.join("\n"));
