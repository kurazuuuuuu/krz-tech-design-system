// 見本(showcase/index.html)を、アーティファクトとして出せる形にまとめる。
// node scripts/showcase.mjs [出力先]   既定は .showcase/。index.html と krz.css、krz.js が並ぶ
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = new URL("../", import.meta.url);
const out = resolve(process.argv[2] ?? new URL(".showcase/", root).pathname);
await mkdir(out, { recursive: true });
const html = (await readFile(new URL("showcase/index.html", root), "utf8"))
  .replaceAll("../dist/krz.css", "./krz.css")
  .replaceAll("../js/krz.js", "./krz.js");
await writeFile(resolve(out, "index.html"), html);
await copyFile(new URL("dist/krz.css", root), resolve(out, "krz.css"));
await copyFile(new URL("js/krz.js", root), resolve(out, "krz.js"));
console.log(out);
