import {
  type CSSProperties,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Career, Lab, Recognition } from "./Chapters";
import IntroSequence from "./components/intro/IntroSequence";
import { me, projects } from "./data.mjs";
import { MotionController } from "./MotionController";
import { RetryNote } from "./RetryNote";
import { Portfolio, Study } from "./Work";

const links = [
  ["Work", "work"],
  ["Recognition", "recognition"],
  ["Lab", "lab"],
  ["About", "about"],
  ["Experience", "journey"],
] as const;

type PaletteItem = {
  title: string;
  url: string;
  group: string;
  action?: "replay";
};

const paletteItems: PaletteItem[] = [
  ...links.map(([title, id]) => ({
    title,
    url: `/#${id}`,
    group: "Section",
  })),
  { title: "Toolbox", url: "/#toolbox", group: "Section" },
  { title: "Résumé", url: me.resume, group: "Document" },
  { title: "Contact", url: "#contact", group: "Section" },
  {
    title: "Replay intro",
    url: "/?replay=1",
    group: "Experience",
    action: "replay",
  },
  { title: "Replay intro", url: "/?replay=1", group: "Experience", action: "replay" },
  ...projects.map((p) => ({
    title: p.title,
    url: `/work/${p.slug}/`,
    group: p.area,
  })),
];

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const idx = text.toLowerCase().indexOf(trimmed.toLowerCase());
  if (idx < 0) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="cmdMatch">{text.slice(idx, idx + trimmed.length)}</mark>
      {text.slice(idx + trimmed.length)}
    </>
  );
}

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

function Header({
  path,
  onReplayIntro,
}: {
  path: string;
  onReplayIntro: () => void;
}) {
  const [active, setActive] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const activeRef = useRef("");
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paletteItems;
    return paletteItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query]);

  function openPalette(opener?: HTMLElement | null) {
    openerRef.current =
      opener ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setQuery("");
    setSelected(0);
    if (dlg.current && !dlg.current.open) {
      dlg.current.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function closePalette() {
    dlg.current?.close();
  }

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    if (!active) {
      nav.style.setProperty("--nav-o", "0");
      return;
    }
    const target = nav.querySelector<HTMLAnchorElement>(
      `a[href="/#${active}"]`,
    );
    if (!target) {
      nav.style.setProperty("--nav-o", "0");
      return;
    }
    const syncIndicator = () => {
      const navRect = nav.getBoundingClientRect();
      const linkRect = target.getBoundingClientRect();
      if (!linkRect.width) {
        nav.style.setProperty("--nav-o", "0");
        return;
      }
      nav.dataset.indicator = "ready";
      nav.style.setProperty("--nav-x", `${linkRect.left - navRect.left}px`);
      nav.style.setProperty("--nav-w", `${linkRect.width}`);
      nav.style.setProperty("--nav-o", "1");
    };
    syncIndicator();
    window.addEventListener("resize", syncIndicator, { passive: true });
    return () => window.removeEventListener("resize", syncIndicator);
  }, [active]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id],footer"),
    );
    let frame = 0;

    function measure() {
      frame = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;

      let next = "";
      if (atBottom) {
        next = "contact";
      } else {
        for (const el of sections) {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.38) {
            next = el.id;
          }
        }
      }

      headerRef.current?.style.setProperty("--progress", progress.toFixed(4));
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    function handleKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dlg.current?.open) closePalette();
        else openPalette();
      }
    }

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const boundedSelected =
    filtered.length === 0 ? -1 : Math.min(selected, filtered.length - 1);

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header ref={headerRef} className={active ? "solid" : ""}>
        <div className="wrap bar">
          <a className="brand" href="/" aria-label="Eshwar S home">
            <img
              alt=""
              src="/mark.svg"
              width="58"
              height="34"
              data-es-logo=""
            />
          </a>
          <nav ref={navRef} aria-label="Primary navigation">
            {links.map(([title, id], i) => (
              <a
                key={id}
                href={`/#${id}`}
                style={{ "--nav-i": i } as CSSProperties}
                aria-current={active === id ? "location" : undefined}
              >
                {title}
              </a>
            ))}
            <span className="navIndicator" aria-hidden="true" />
          </nav>
          <div className="barRight">
            <button
              type="button"
              className="key"
              onClick={(e) => openPalette(e.currentTarget)}
              aria-label="Quick navigation"
            >
              Ctrl K
            </button>
            <a className="pill" href="#contact" data-magnetic="">
              Let’s talk <Arrow />
            </a>
            <button
              type="button"
              className="mobile"
              onClick={(e) => openPalette(e.currentTarget)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dlg}
        className="cmdDialog"
        aria-label="Quick navigation"
        onClose={() => openerRef.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) closePalette();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && filtered.length > 0) {
            e.preventDefault();
            setSelected((idx) => (idx + 1) % filtered.length);
          } else if (e.key === "ArrowUp" && filtered.length > 0) {
            e.preventDefault();
            setSelected((idx) => (idx - 1 + filtered.length) % filtered.length);
          } else if (e.key === "Enter" && boundedSelected >= 0) {
            const target = dlg.current?.querySelectorAll<HTMLElement>(
              ".cmdList a, .cmdList button",
            )[boundedSelected];
            if (target && document.activeElement === inputRef.current) {
              e.preventDefault();
              target.click();
            }
          }
        }}
      >
        <div className="cmdTop">
          <span className="cmdHint">↑↓ Navigate · Enter Open · Esc Close</span>
          <button type="button" className="cmdClose" onClick={closePalette}>
            Close ×
          </button>
        </div>
        <input
          ref={inputRef}
          aria-label="Search sections and projects"
          placeholder="Find a section or project"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
        />
        <div className="cmdList">
          {filtered.length === 0 ? (
            <p className="cmdEmpty" role="status">
              No matching sections or projects for “{query}”.
            </p>
          ) : (
            filtered.map((item, i) =>
              item.action === "replay" ? (
                <button
                  key={item.title}
                  type="button"
                  className="cmdActionBtn"
                  data-selected={i === boundedSelected ? "true" : undefined}
                  style={{ "--cmd-i": i } as CSSProperties}
                  onMouseEnter={() => setSelected(i)}
                  onClick={() => {
                    closePalette();
                    if (path === "/") {
                      window.scrollTo({ top: 0, behavior: "instant" });
                      requestAnimationFrame(() => onReplayIntro());
                    } else {
                      window.location.assign("/?replay=1");
                    }
                  }}
                >
                  <span>{highlightMatch(item.title, query)}</span>
                  <span className="cmdMeta">
                    <span>{item.group}</span>
                    <Arrow />
                  </span>
                </button>
              ) : (
                <a
                  key={item.url + item.title}
                  href={item.url}
                  data-selected={i === boundedSelected ? "true" : undefined}
                  style={{ "--cmd-i": i } as CSSProperties}
                  onMouseEnter={() => setSelected(i)}
                  onClick={closePalette}
                >
                  <span>{highlightMatch(item.title, query)}</span>
                  <span className="cmdMeta">
                    <span>{item.group}</span>
                    <Arrow />
                  </span>
                </a>
              ),
            )
          )}
        </div>
      </dialog>
    </>
  );
}

function Hero() {
  const host = useRef<HTMLDivElement>(null);
  const pause = useRef(false);
  const pulseTimer = useRef<number | undefined>(undefined);
  const [stopped, stop] = useState(false);
  const [pulse, send] = useState(0);
  const [pulsing, setPulsing] = useState(false);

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
    let done = false;
    let dispose: (() => void) | undefined;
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
      if (pulseTimer.current) clearTimeout(pulseTimer.current);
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
      <div className="heroSweep" aria-hidden="true" />
      <div className="heroBody wrap">
        <div className="status" data-intro="meta">
          <i />
          Available for work
        </div>
        <p className="heroRole" data-intro="role-line">
          Final-year B.Tech IT · Graduating April 2027 · Seeking Full-Stack /
          Backend Engineer roles
        </p>
        <div className="heroNameWrap" data-intro="name">
          <h1>ESHWAR S</h1>
        </div>
        <div className="position" data-intro="role">
          <span data-intro="role-1">Full-Stack Engineer</span> <b>/</b>{" "}
          <span data-intro="role-2">Distributed Systems</span> <b>/</b>{" "}
          <span data-intro="role-3">Applied AI</span>
        </div>
        <div className="actions" data-intro="actions">
          <a className="pill primary" href="#work" data-magnetic="">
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
      <div className="heroBase wrap" data-intro="base">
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
            data-pulse={pulsing ? "true" : undefined}
            aria-label="Send signal"
            onClick={() => {
              send((v) => v + 1);
              setPulsing(false);
              requestAnimationFrame(() => setPulsing(true));
              if (pulseTimer.current) clearTimeout(pulseTimer.current);
              pulseTimer.current = window.setTimeout(
                () => setPulsing(false),
                720,
              );
              if (host.current) host.current.dataset.sent = "true";
              host.current?.dispatchEvent(new Event("signal"));
            }}
          >
            <svg width="42" height="22" viewBox="0 0 42 22" aria-hidden="true">
              {[4, 8, 14, 8, 21, 12, 6, 16, 8, 4].map((h, i) => (
                <path
                  key={i.toString()}
                  style={{ "--i": i } as CSSProperties}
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
            aria-pressed={stopped}
            onClick={() => {
              pause.current = !pause.current;
              stop(pause.current);
              host.current?.dispatchEvent(new Event("motion"));
              const root = document.getElementById("root");
              if (root) {
                root.dataset.motionPaused = String(pause.current);
                root.dispatchEvent(new Event("portfolio:motionchange"));
              }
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
  const [time, tick] = useState("");
  const [copy, label] = useState("Copy email");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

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
    return () => {
      clearInterval(timer);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  return (
    <footer id="contact" data-reveal="">
      <div className="wrap">
        <img className="endMark" alt="" src="/mark.svg" />
        <div className="status" data-reveal="" data-reveal-order="0">
          <i />
          Available for work
        </div>
        <h2 data-reveal="" data-reveal-order="1">
          Let’s build something
          <br />
          worth scaling.
        </h2>
        <div className="actions" data-reveal="" data-reveal-order="2">
          <a href={`mailto:${me.email}`}>{me.email}</a>
          <button
            type="button"
            className="pill copyBtn"
            data-copied={copied ? "true" : undefined}
            aria-live="polite"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(me.email);
                label("Copied ✓");
                setCopied(true);
              } catch {
                label("Select the address to copy");
                setCopied(false);
              }
              if (copyTimer.current) clearTimeout(copyTimer.current);
              copyTimer.current = window.setTimeout(() => {
                label("Copy email");
                setCopied(false);
              }, 3000);
            }}
          >
            {copy}
          </button>
        </div>
        <div className="bottom" data-reveal="" data-reveal-order="3">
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
  const [introRun, setIntroRun] = useState<{ key: number; replay: boolean }>(
    () => ({ key: 0, replay: false }),
  );

  useEffect(() => {
    if (path !== "/") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("replay") === "1") {
      params.delete("replay");
      const nextSearch = params.toString();
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`,
      );
      window.scrollTo({ top: 0, behavior: "instant" });
      setIntroRun((prev) => ({ key: prev.key + 1, replay: true }));
    }
  }, [path]);

  return (
    <>
      <MotionController />
      {path === "/" && (
        <IntroSequence
          key={introRun.key}
          replay={introRun.replay}
          logo="/mark.svg"
          portrait="/portrait.webp"
          vista="/gallery/summit-flags.jpg"
          bny="/madras.webp"
        />
      )}
      <Header
        path={path}
        onReplayIntro={() =>
          setIntroRun((prev) => ({ key: prev.key + 1, replay: true }))
        }
      />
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
