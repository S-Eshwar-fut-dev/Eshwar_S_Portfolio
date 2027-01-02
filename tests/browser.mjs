import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { projects } from "../src/data.mjs";

mkdirSync("previews", { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 250));
  });
  page.setDefaultTimeout(20000);
  const host = "https://build.test";
  await page.route(host + "/**", (r) => {
    const pathname = new URL(r.request().url()).pathname;
    if (pathname.startsWith("/_vercel/")) return r.fulfill({ status: 204 });
    let path = "dist" + pathname;
    if (path.endsWith("/")) path += "index.html";
    return existsSync(path) ? r.fulfill({ path }) : r.fulfill({ status: 404 });
  });
  const el = (s) => page.locator(s).first();
  const click = async (s) => el(s).click();
  const snap = async (name, fullPage = true) =>
    page.screenshot({ path: "previews/" + name + ".png", fullPage });
  async function visit(path) {
    await page.goto(host + path);
    await page.evaluate(() => document.fonts.ready);
  }
  await visit("/");
  await el(".scene").dispatchEvent("motion");
  await el(".scene.ready").waitFor({ timeout: 40000 });
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = "eager";
        return i.decode();
      }),
    );
  });
  await snap("Desktop");
  await click(".send");
  assert.match(await el(".send").innerText(), /1/);
  await page.keyboard.press("Control+k");
  await el("dialog input").fill("Vista");
  await click("dialog a");
  await page.waitForURL("**/work/vista/");
  await page.goBack();
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : get.call(this, type, ...args);
    };
  });
  for (const width of [390, 320, 375, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const path of [
      "/",
      ...projects.map((p) => "/work/" + p.slug + "/"),
      "/404.html",
    ]) {
      await visit(path);
      const diff = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (diff > 1)
        errors.push([
          path,
          width,
          diff,
          await page.evaluate(() =>
            [...document.querySelectorAll("body *")]
              .filter(
                (n) =>
                  n.getBoundingClientRect().right > innerWidth + 3 &&
                  !n.closest("footer,.scene"),
              )
              .slice(0, 3)
              .map((e) => e.tagName + "." + e.className),
          ),
        ]);
      if (path === "/") {
        await el(".fallback").waitFor();
        if (width === 390) {
          await page.evaluate(async () => {
            await Promise.all(
              [...document.images].map((i) => {
                i.loading = "eager";
                return i.decode();
              }),
            );
          });
          await snap("Mobile");
        }
        if (width < 800) {
          await click(".mobile");
          await click("dialog a");
          assert.equal(await el("dialog").isVisible(), false);
        }
      } else if (path !== "/404.html") {
        await click(".stages button:nth-child(3)");
        assert.equal(
          await el(".architecture h3").textContent(),
          await el(".stages button:nth-child(3)").textContent(),
        );
        if (width === 1440 && path === "/work/vista/") {
          await page.evaluate(() => window.scrollTo(0, 0));
          await snap("CaseStudy");
        }
      }
    }
    console.log("Checked", width, errors.slice(-1));
  }
  await page.setViewportSize({ width: 1350, height: 900 });
  await visit("/");
  await click(".vista .chips button:nth-child(2)");
  await click(".vista .demoButton");
  await click(".rescue .demoButton");
  await click(".eoncord input[type=checkbox]");
  await click(".eoncord .demoButton");
  await el(".sigma input").press("End");
  assert.match(await el(".sigma b").innerText(), /0 \/ 24/);
  await click(".eon .chips button");
  assert.match(await el(".eon p").innerText(), /Eoncord/);
  await click(".routezero .chips button:nth-child(2)");
  assert.match(await el(".routezero b").innerText(), /Importing 12\.4 kWh/);
  await click(".routezero .chips button:nth-child(1)");
  assert.match(await el(".routezero b").innerText(), /Importing 9\.1 kWh/);
  await click(".routezero .chips button:nth-child(2)");
  await click(".routezero .chips button:nth-child(3)");
  assert.match(await el(".routezero b").innerText(), /Exporting 8\.9 kWh/);
  await click(".lab .primary");
  assert.match(await el(".lab output").innerText(), /1/);
  await click(".lab [aria-pressed=false]");
  for (const key of ["A", "B", "C", "A", "D"])
    await page
      .getByRole("button", { name: "Read " + key, exact: true })
      .click();
  assert.match(await el(".lab output").innerText(), /evicted B/);
  await click(".toolbar button");
  await click(".circuit button:nth-of-type(4)");
  assert.match(await el(".blueprint article").innerText(), /PostgreSQL/);
  await click("footer button");
  await page.waitForFunction(() =>
    /Copied|Select/.test(
      document.querySelector("footer button")?.textContent || "",
    ),
  );
  assert.match(await el("footer button").innerText(), /Copied|Select/);
  await page.waitForFunction(() =>
    document
      .querySelector(".vista output")
      ?.textContent.includes("Report ready"),
  );
  assert.match(await el(".vista code").textContent(), /claim.invalid/);
  assert.match(await el(".rescue output").textContent(), /1 write · 1 read/);
  assert.match(await el(".chat small").textContent(), /rolled back/);
  assert.equal(await page.locator(".chat>div").count(), 0);
  console.log("Interactive checks passed", errors.slice(0, 5));
  assert.equal(errors.length, 0);
} finally {
  await b.close();
}
