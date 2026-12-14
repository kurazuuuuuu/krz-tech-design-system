// css/*.css を 1 つにまとめて dist/krz.css を作る。各ファイルは @layer に入れるので、使う側の(層のない)CSS が必ず勝つ。
// node scripts/build.mjs          作る
// node scripts/build.mjs --check  dist が css/ と合っているかだけ調べる(合っていなければ終了コード 1)
import { readFile, writeFile, mkdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const pkg = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
const parts = [
  ["tokens", "css/tokens.css"],
  ["base", "css/base.css"],
  ["components", "css/components.css"],
  ["prose", "css/prose.css"],
  ["site", "css/site.css"],
];

// @property は層の外に出す
const hoisted = [];
let body = "";
for (const [name, file] of parts) {
  let css = await readFile(new URL(file, root), "utf8");
  css = css.replace(/^@property[^\n]*\n/gm, (m) => (hoisted.push(m), ""));
  body += `@layer krz.${name} {\n${css.trimEnd()}\n}\n`;
}
const out =
  `/* krz-tech-design-system v${pkg.version} | MIT | https://github.com/kurazuuuuuu/krz-tech-design-system */\n` +
  `@layer ${parts.map(([n]) => `krz.${n}`).join(", ")};\n` +
  hoisted.join("") +
  body;

const target = new URL("dist/krz.css", root);
if (process.argv.includes("--check")) {
  const now = await readFile(target, "utf8").catch(() => "");
  if (now !== out) {
    console.error("dist/krz.css が古い。node scripts/build.mjs を実行する");
    process.exit(1);
  }
  console.log("dist/krz.css は最新");
} else {
  await mkdir(new URL("dist/", root), { recursive: true });
  await writeFile(target, out);
  console.log(`dist/krz.css (${out.length} bytes)`);
}
