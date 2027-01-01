import { build } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import { me, projects } from "./src/data.mjs";
const base = new URL(
  process.env.SITE_URL ||
    "https://eshwar-s-systems.goofywoodpecker1024.chatgpt.site",
).origin;
await build({
  build: {
    ssr: "src/server.tsx",
    outDir: ".ssr",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "server.mjs" } },
  },
});
const { render } = await import("./.ssr/server.mjs");
await build({
  build: {
    rollupOptions: {
      input: "src/client.tsx",
      output: {
        entryFileNames: "client.js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});
const routes = [
  "/",
  ...projects.map((p) => "/work/" + p.slug + "/"),
  "/writing/what-happens-on-the-retry/",
  "/404.html",
];
for (const path of routes) {
  const project = projects.find((p) => path === "/work/" + p.slug + "/");
  const isRetryNote = path === "/writing/what-happens-on-the-retry/";
  const title = project
    ? project.title + " — Eshwar S"
    : isRetryNote
      ? "What happens on the retry? — Eshwar S"
      : path === "/"
        ? "Eshwar S — Full-Stack Engineer · Distributed Systems & Applied AI"
        : "Signal lost — Eshwar S";
  const description =
    project?.summary ||
    (isRetryNote
      ? "How RescueLoop uses idempotency keys, read-back verification, and an encrypted SQLite outbox to reconcile uncertain carrier writes after timeouts."
      : "Engineering portfolio of Eshwar S, National Top 10 at the India AI Impact Summit Buildathon. Explore interactive systems, projects and engineering experiments.");
  const url = base + path;
  const author = {
    "@type": "Person",
    name: me.name,
    jobTitle: me.role,
    url: base,
    sameAs: [me.github, me.linkedin],
  };
  const schema = project
    ? {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description,
        author,
        url,
        codeRepository: project.repo
          ? me.github + "/" + project.repo
          : undefined,
      }
    : isRetryNote
      ? {
          "@type": "TechArticle",
          headline: "What happens on the retry?",
          description,
          author,
          url,
        }
      : author;
  const name = "dist" + path + (path.endsWith("/") ? "index.html" : "");
  mkdirSync(name.slice(0, name.lastIndexOf("/")), { recursive: true });
  writeFileSync(
    name,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${description}"><meta name="theme-color" content="#050915"><link rel="preload" as="font" href="/space.woff2" type="font/woff2" crossorigin><link rel="icon" href="/mark.svg"><link rel="canonical" href="${url}"><link rel="preload" href="/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/client.css"><meta property="og:title" content="${title}"><meta property="og:url" content="${url}"><meta property="og:description" content="${description}"><meta property="og:image" content="${base}/social.png"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...schema })}</script></head><body><div id="root" data-route="${path}">${render(path)}</div><script type="module" src="/client.js"></script></body></html>`,
  );
}
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml",
);
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes
      .slice(0, -1)
      .map((p) => "<url><loc>" + base + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
