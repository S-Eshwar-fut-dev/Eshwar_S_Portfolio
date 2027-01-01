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
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  await p.setViewportSize({ width, height });

  await p.goto("https://build.test/");
  await p.locator(".scene").dispatchEvent("pointerdown");
  await p.waitForSelector(".scene.ready", { timeout: 50000 });
  await p.evaluate(() => document.fonts.ready);
  const snap = async (name) =>
    p.screenshot({ path: "previews/" + name + ".png" });
  await snap(width === 390 ? "MobileHero" : "Hero");
  await p.addStyleTag({
    content:
      "header,.heroBase,.heroBody,.shade{visibility:hidden}.hero{background:radial-gradient(ellipse at 75% 48%,#132b56 0%,#060c1c 43%,#030610 80%)}",
  });
  await p.screenshot({
    path: width === 390 ? "/tmp/phone.png" : "/tmp/art.png",
  });
}
await b.close();
