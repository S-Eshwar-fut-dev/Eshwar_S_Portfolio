import { useEffect, useRef, useState } from "react";
import { me, projects } from "./data.mjs";
import { Portfolio, Study } from "./Work";
import { Career, Lab, Recognition } from "./Chapters";
import { RetryNote } from "./RetryNote";
const links = [
  ["Work", "work"],
  ["Recognition", "recognition"],
  ["Lab", "lab"],
  ["About", "about"],
  ["Experience", "journey"],
];
export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d={down ? "M12 3v18M5 14l7 7 7-7" : "M4 20 20 4M5 4h15v15"} />
    </svg>
  );
}
function Header() {
  const [active, set] = useState(""),
    dlg = useRef<HTMLDialogElement>(null),
    [query, q] = useState("");
  function open() {
    q("");
    dlg.current?.showModal();
  }
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("section[id],footer"),
    );
    function update() {
      document
        .querySelector("header")
        ?.style.setProperty(
          "--progress",
          String(
            scrollY /
              Math.max(1, document.documentElement.scrollHeight - innerHeight),
          ),
        );
      set(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 3
          ? "contact"
          : sections
              .filter(
                (el) => el.getBoundingClientRect().top < innerHeight * 0.38,
              )
              .at(-1)?.id || "",
      );
    }
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className={active ? "solid" : ""}>
        <div className="wrap bar">
          <a className="brand" href="/" aria-label="Eshwar S home">
            <img alt="" src="/mark.svg" width="58" height="34" />
          </a>
          <nav>
            {links.map(([title, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="barRight">
            <button
              type="button"
              className="key"
              onClick={open}
              aria-label="Quick navigation"
            >
              Ctrl K
            </button>
            <a className="pill" href="#contact">
              Let’s talk <Arrow />
            </a>
            <button type="button" className="mobile" onClick={open}>
              Menu
            </button>
          </div>
        </div>
      </header>
      <dialog ref={dlg} aria-label="Quick navigation">
        <button type="button" onClick={() => dlg.current?.close()}>
          Close ×
        </button>
        <input
          aria-label="Search sections and projects"
          placeholder="Find a section or project"
          value={query}
          onChange={(e) => q(e.target.value)}
        />
        {[
          ...links.map(([n, id]) => [n, `/#${id}`]),
          ["Toolbox", "/#toolbox"],
          ["Résumé", me.resume],
          ["Contact", "#contact"],
          ...projects.map((p) => [p.title, `/work/${p.slug}/`]),
        ]
          .filter(([n]) => n.toLowerCase().includes(query.toLowerCase()))
          .map(([n, url]) => (
            <a key={n} href={url} onClick={() => dlg.current?.close()}>
              {n}
              <Arrow />
            </a>
          ))}
      </dialog>
    </>
  );
}
function Hero() {
  const host = useRef<HTMLDivElement>(null),
    pause = useRef(false),
    [stopped, stop] = useState(false),
    [pulse, send] = useState(0);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      pause.current = pref.matches;
      stop(pref.matches);
      el?.dispatchEvent(new Event("motion"));
    }
    update();
    pref.addEventListener("change", update);
    let done = false,
      dispose: (() => void) | undefined;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: el.clientWidth >= 760,
    });
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const cpu = !!(
      gl &&
      info &&
      /SwiftShader|llvmpipe|software rasterizer/i.test(
        gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
      )
    );
    let started = false;
    function begin() {
      if (!el || started || !gl) return;
      started = true;
      import("./scene")
        .then(({ mount }) => {
          if (!done) {
            dispose = mount(el, () => pause.current, canvas, gl, cpu);
            if (cpu && el.dataset.sent) el.dispatchEvent(new Event("signal"));
          }
        })
        .catch(() => el.classList.add("fallback"));
    }
    if (!gl) {
      el.classList.add("fallback");
      pause.current = true;
      stop(true);
    } else if (cpu) {
      pause.current = true;
      stop(true);
      el.addEventListener("pointerdown", begin);
      el.addEventListener("motion", begin);
      el.addEventListener("signal", begin);
    } else begin();
    return () => {
      el.removeEventListener("pointerdown", begin);
      el.removeEventListener("motion", begin);
      el.removeEventListener("signal", begin);
      done = true;
      dispose?.();
      pref.removeEventListener("change", update);
    };
  }, []);
  return (
    <div className="hero" id="top">
      <div ref={host} className="scene" aria-hidden="true" />
      <div className="shade" />
      <div className="heroBody wrap">
        <div className="status">
          <i />
          Available for work
        </div>
        <p className="heroRole">
          Final-year B.Tech IT · Graduating April 2027 · Seeking Full-Stack /
          Backend Engineer roles
        </p>
        <h1>ESHWAR S</h1>
        <div className="position">
          Full-Stack Engineer <b>/</b> Distributed Systems <b>/</b> Applied AI
        </div>
        <div className="actions">
          <a className="pill primary" href="#work">
            Explore work <Arrow down />
          </a>
          <a className="resume" href={me.resume} download>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M12 2v14m-6-6 6 6 6-6M3 15v6h18v-6" />
            </svg>
            Résumé
          </a>
        </div>
      </div>
      <div className="heroBase wrap">
        <a href="#recognition" className="honor">
          <svg
            width="35"
            height="40"
            viewBox="0 0 36 40"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="18" cy="15" r="12" />
            <path d="m11 25-3 12 10-5 10 5-3-12M18 8l2 5 5 .2-4 3.5 1 5-4-3-4 3 1-5-4-3.5 5-.2Z" />
          </svg>
          <div>
            National Top 10<small>India AI Impact Summit 2026</small>
          </div>
        </a>
        <div className="transport">
          <button
            type="button"
            className="send"
            aria-label="Send signal"
            onClick={() => {
              send((v) => v + 1);
                if (host.current) host.current.dataset.sent = "true";
              host.current?.dispatchEvent(new Event("signal"));
            }}
          >
            <svg width="42" height="22" viewBox="0 0 42 22" aria-hidden="true">
              {[4, 8, 14, 8, 21, 12, 6, 16, 8, 4].map((h, i) => (
                <path
                  key={i.toString()}
                  d={`M${i * 4 + 1} ${11 - h / 2}v${h}`}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              ))}
            </svg>
            {pulse ? `Signal ${pulse} sent` : "Send signal"}
          </button>
          <button
            type="button"
            aria-label={stopped ? "Play motion" : "Pause motion"}
            onClick={() => {
              pause.current = !pause.current;
              stop(pause.current);
              host.current?.dispatchEvent(new Event("motion"));
            }}
          >
            {stopped ? "▶" : "Ⅱ"}
          </button>
        </div>
      </div>
      {pulse > 0 && <div key={pulse} className="packet" aria-hidden="true" />}
    </div>
  );
}
function Footer() {
  const [time, tick] = useState(""),
    [copy, label] = useState("Copy email");
  useEffect(() => {
    const update = () =>
      tick(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }),
      );
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <footer id="contact">
      <div className="wrap">
        <img className="endMark" alt="" src="/mark.svg" />
        <div className="status">
          <i />
          Available for work
        </div>
        <h2>
          Let’s build something
          <br />
          worth scaling.
        </h2>
        <div className="actions">
          <a href={`mailto:${me.email}`}>{me.email}</a>
          <button
            type="button"
            className="pill"
            aria-live="polite"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(me.email);
                label("Copied");
              } catch {
                label("Select the address to copy");
              }
              setTimeout(() => label("Copy email"), 3000);
            }}
          >
            {copy}
          </button>
        </div>
        <div className="bottom">
          <span>Chennai, IN · {time} IST</span>
          <a href={me.github}>
            GitHub <Arrow />
          </a>
          <a href={me.linkedin}>
            LinkedIn <Arrow />
          </a>
          <a download href={me.resume}>
            Résumé
          </a>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
export default function App({ path }: { path: string }) {
  const idx = projects.findIndex((p) => path === `/work/${p.slug}/`);
  return (
    <>
      <Header />
      <main id="main">
        {path === "/" ? (
          <>
            <Hero />
            <Recognition />
            <Portfolio />
            <Lab />
            <Career />
          </>
        ) : idx >= 0 ? (
          <Study index={idx} />
        ) : path === "/writing/what-happens-on-the-retry/" ? (
          <RetryNote />
        ) : (
          <section className="wrap pad">
            <h1>404 · Signal lost</h1>
            <a href="/">Return home</a>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
