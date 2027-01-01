import { existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

mkdirSync("previews", { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ reducedMotion: "reduce" });
p.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 350));
});
p.on("pageerror", (e) => console.log(e.message));
await p.route("https://build.test/**", (r) => {
  let path = "dist" + new URL(r.request().url()).pathname;
  if (path.endsWith("/")) path += "index.html";
  return existsSync(path) ? r.fulfill({ path }) : r.fulfill({ status: 404 });
});

import assert from "node:assert/strict";

try {
  await p.setViewportSize({ width: 960, height: 720 });
  await p.goto("https://build.test/");
  await p.getByRole("button", { name: "Play motion" }).click();
  await p.waitForSelector(".scene.ready", { timeout: 30000 });
  await p.mouse.move(700, 360);
  await p.mouse.down();
  await p.mouse.move(835, 375, { steps: 3 });
  await p.mouse.up();
  await p.getByRole("button", { name: "Pause motion" }).click();
  await p.getByRole("button", { name: "Send signal" }).click();
  assert.equal(await p.locator(".scene canvas").count(), 1);
  await p.getByRole("button", { name: "Play motion" }).click();
  await p.mouse.wheel(0, 310);
  await p.waitForFunction(() => scrollY > 0);
  await p.evaluate(() => window.scrollTo(0, 1500));
  await p.waitForFunction(
    () => document.querySelector(".scene").getBoundingClientRect().bottom < 0,
  );
  console.log("GL start, drag, pause, packet, resume and scroll passed");
} finally {
  await b.close();
}
