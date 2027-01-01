import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { projects } from "../src/data.mjs";

const paths = [
  "/",
  ...projects.map((p) => "/work/" + p.slug + "/"),
  "/writing/what-happens-on-the-retry/",
  "/404.html",
];
for (const path of paths) {
  const html = readFileSync(
    "dist" + path + (path.endsWith("/") ? "index.html" : ""),
    "utf8",
  );
  assert.equal(html.match(/<h1>/g).length, 1);
  JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
  for (const [, link] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (link.startsWith("http") || link.startsWith("mailto:")) continue;
    const [pathname, anchor] = link.split("#");
    const file =
      "dist" +
      (pathname || path) +
      ((pathname || path).endsWith("/") ? "index.html" : "");
    assert(existsSync(file), file);
    if (anchor)
      assert(readFileSync(file, "utf8").includes('id="' + anchor + '"'), link);
  }
}
console.log(
  "Passed metadata, local assets and fragment checks on",
  paths.length,
  "pages",
);
