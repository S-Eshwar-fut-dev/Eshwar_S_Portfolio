export const INTRO_TIMING = {
  signal: 0,
  identity: 2600,
  engineer: 6200,
  achievements: 10200,
  philosophy: 14100,
  logoDock: 16500,
  heroReveal: 17250,
  complete: 18000,
} as const;

export interface SignalOptions {
  logo?: string;
  portrait?: string;
  vista?: string;
  bny?: string;
  target?: string;
  replay?: boolean;
  onPhase?: (phase: "playing" | "revealing" | "done") => void;
  onDone?: () => void;
}

const SEEN_KEY = "es-signal-intro-seen";
const CHAPTER_LABELS = [
  "01 / 06 · ORIGIN",
  "02 / 06 · IDENTITY",
  "03 / 06 · DISCIPLINES",
  "04 / 06 · PROOF",
  "05 / 06 · PHILOSOPHY",
  "06 / 06 · PORTFOLIO",
] as const;

export function shouldPlayIntro(replay = false): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (!window.HTMLDialogElement || !Element.prototype.animate) {
    return false;
  }
  if (replay) return true;
  if (window.location.pathname !== "/") return false;
  if (window.location.hash || window.scrollY > 5) return false;

  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (nav?.type === "back_forward") return false;
  if (nav?.type === "reload") return true;

  try {
    if (window.sessionStorage.getItem(SEEN_KEY) === "1") return false;
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.origin === window.location.origin && ref.pathname !== "/") {
        return false;
      }
    }
  } catch {
    // Storage blocked — allow direct top visit playback.
  }
  return true;
}

function markSeen() {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // ignore storage errors
  }
}

export function playSignal(options: SignalOptions = {}): () => void {
  const {
    logo = "/mark.svg",
    portrait = "/portrait.webp",
    vista = "/gallery/summit-flags.jpg",
    bny = "/madras.webp",
    target = "[data-es-logo]",
    replay = false,
    onPhase,
    onDone,
  } = options;

  const html = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!shouldPlayIntro(replay)) {
    html.dataset.introState = "done";
    delete html.dataset.esDocking;
    onPhase?.("done");
    onDone?.();
    return () => {};
  }

  markSeen();
  html.dataset.introState = "playing";
  onPhase?.("playing");

  const d = document.createElement("dialog");
  d.className = "esi";
  d.setAttribute("aria-label", "Eshwar S · Cinematic Introduction");
  d.innerHTML = `
    <div class="esi-bg">
      <div class="esi-atmosphere" aria-hidden="true"></div>
      <div class="esi-grid-overlay" aria-hidden="true"></div>

      <svg class="esi-line" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path class="esi-strand-blue" d="M-40 735 C300 725 430 470 720 450 S1140 190 1490 175" pathLength="1"/>
        <path class="esi-strand-copper" d="M-40 720 C310 710 438 456 720 450 S1150 212 1490 145" pathLength="1"/>
        <path class="esi-strand-pulse-glow" d="M-40 720 C310 710 438 456 720 450 S1150 212 1490 145" pathLength="1"/>
        <path class="esi-strand-pulse" d="M-40 720 C310 710 438 456 720 450 S1150 212 1490 145" pathLength="1"/>
      </svg>

      <div class="esi-origin" aria-hidden="true">
        <span class="esi-origin-ring"></span>
        <span class="esi-origin-core"></span>
      </div>

      <div class="esi-mark" aria-hidden="true">ES</div>

      <div class="esi-hud-top" aria-hidden="true">
        <span class="esi-chapter-label">01 / 06 · ORIGIN</span>
      </div>

      <div class="esi-stage">
        <!-- Chapter 02: Identity -->
        <section class="esi-scene esi-id">
          <div class="esi-hello-wrap">
            <div class="esi-mask esi-hello" aria-label="Hello, I'm"></div>
            <div class="esi-divider" aria-hidden="true"></div>
          </div>
          <div class="esi-name" aria-label="Eshwar S"></div>
          <div class="esi-mask esi-id-sub">
            <span>Software Engineer <b>·</b> Chennai, India</span>
          </div>
        </section>

        <!-- Chapter 03: The Engineer -->
        <section class="esi-scene esi-profile">
          <div class="esi-profile-grid">
            <figure class="esi-photo-wrap">
              <div class="esi-photo"><b>ES</b></div>
              <figcaption class="esi-photo-cap">Chennai Institute of Technology · Class of 2027</figcaption>
            </figure>
            <div class="esi-profile-copy">
              <div class="esi-mask esi-profile-kicker">
                <span>Core Focus</span>
              </div>
              <div class="esi-disciplines">
                <i class="esi-rail" aria-hidden="true"></i>
                <div class="esi-disc-row">
                  <em aria-hidden="true">01</em>
                  <div class="esi-mask"><span>Full-Stack Developer</span></div>
                </div>
                <div class="esi-disc-row">
                  <em aria-hidden="true">02</em>
                  <div class="esi-mask"><span>Distributed Systems</span></div>
                </div>
                <div class="esi-disc-row">
                  <em aria-hidden="true">03</em>
                  <div class="esi-mask"><span>Applied AI</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Chapter 04: Selected Proof of Work -->
        <section class="esi-scene esi-awards">
          <div class="esi-awards-grid">
            <article class="esi-card esi-card-hero">
              <div class="esi-card-media"></div>
              <div class="esi-card-scrim"></div>
              <div class="esi-card-text">
                <span class="esi-card-kicker">Recognition 01</span>
                <strong>National Top 10</strong>
                <small>India AI Impact Summit Buildathon 2026</small>
              </div>
            </article>
            <article class="esi-card esi-card-top">
              <div class="esi-card-media"></div>
              <div class="esi-card-scrim"></div>
              <div class="esi-card-text">
                <span class="esi-card-kicker">Recognition 02</span>
                <strong>2nd Runner-Up</strong>
                <small>BNY Mellon Service Design Jam 2026</small>
              </div>
            </article>
            <article class="esi-card esi-card-stat">
              <div class="esi-stat-accent" aria-hidden="true"></div>
              <div class="esi-card-text">
                <span class="esi-card-kicker">Competitive Programming</span>
                <strong>LeetCode Knight</strong>
                <small>450+ problems solved</small>
              </div>
            </article>
          </div>
        </section>

        <!-- Chapter 05: Engineering Philosophy -->
        <section class="esi-scene esi-motto">
          <div class="esi-mask"><span>I build systems</span></div>
          <div class="esi-mask esi-scale-line">
            <span>that <em class="esi-scale-word">scale.<i class="esi-scale-sweep" aria-hidden="true"></i><i class="esi-scale-underline" aria-hidden="true"></i></em></span>
          </div>
        </section>
      </div>

      <div class="esi-hud-bottom" aria-hidden="true">
        <div class="esi-progress-track">
          <i class="esi-progress-bar"></i>
        </div>
      </div>
    </div>

    <button class="esi-skip" type="button" aria-label="Skip introduction">
      <span>Skip intro</span><span aria-hidden="true">↗</span>
    </button>
  `;

  const get = <T extends Element>(sel: string) => d.querySelector<T>(sel);
  const bg = get<HTMLElement>(".esi-bg");
  const mark = get<HTMLElement>(".esi-mark");
  const line = get<SVGElement>(".esi-line");
  const hudTop = get<HTMLElement>(".esi-hud-top");
  const hudBottom = get<HTMLElement>(".esi-hud-bottom");
  const chapterLabel = get<HTMLElement>(".esi-chapter-label");
  const progressBar = get<HTMLElement>(".esi-progress-bar");
  const skipBtn = get<HTMLButtonElement>(".esi-skip");

  const jobs: Animation[] = [];
  const timers: number[] = [];
  const previousOverflow = html.style.overflow;
  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  let finished = false;
  let dockAnimation: Animation | undefined;

  function schedule(fn: () => void, ms: number) {
    const id = window.setTimeout(() => {
      if (!finished) fn();
    }, ms);
    timers.push(id);
  }

  function loadImage(
    box: Element | null,
    url: string,
    className = "",
    onReady?: (img: HTMLImageElement) => void,
  ) {
    if (!box || !url) return;
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    if (className) img.className = className;
    img.onload = () => {
      if (!d.isConnected) return;
      const attach = () => {
        if (!d.isConnected) return;
        box.prepend(img);
        onReady?.(img);
      };
      if (typeof img.decode === "function") {
        img.decode().then(attach).catch(attach);
      } else {
        attach();
      }
    };
    img.onerror = () => {
      // Keep gradient/monogram fallback intact if image fails to load.
    };
    img.src = url;
  }

  function finish(notify = true, skipped = false) {
    if (finished) return;
    finished = true;
    for (const id of timers) clearTimeout(id);
    reduced.removeEventListener("change", onSkip);
    window.removeEventListener("pagehide", onSkip);
    window.removeEventListener("resize", updateDockKeyframes);
    window.removeEventListener("keydown", onEscKey);
    for (const job of jobs) job.cancel();
    dockAnimation?.cancel();

    html.style.overflow = previousOverflow;
    delete html.dataset.esDocking;
    html.dataset.introState = "done";

    if (d.open) d.close();
    d.remove();

    if (skipped) {
      if (previousFocus?.isConnected && previousFocus !== document.body) {
        previousFocus.focus({ preventScroll: true });
      } else {
        document
          .querySelector<HTMLElement>(".hero .primary, header .brand")
          ?.focus({ preventScroll: true });
      }
    }

    if (notify) {
      onPhase?.("done");
      onDone?.();
    }
  }

  function onSkip() {
    finish(true, true);
  }

  function onEscKey(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onSkip();
    }
  }

  function computeDockTransform(): string {
    const dest = document.querySelector(target)?.getBoundingClientRect();
    if (!dest?.width || !mark) {
      return "translateY(-35dvh) scale(0.42)";
    }
    const baseW = mark.offsetWidth || 140;
    const x = dest.left + dest.width / 2 - window.innerWidth / 2;
    const y = dest.top + dest.height / 2 - window.innerHeight / 2;
    const scale = dest.width / baseW;
    return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
  }

  function updateDockKeyframes() {
    if (!mark || !dockAnimation) return;
    const effect = dockAnimation.effect;
    if (effect instanceof KeyframeEffect) {
      effect.setKeyframes([
        { transform: "translateY(-35dvh) scale(0.42)" },
        { transform: computeDockTransform() },
      ]);
    }
  }

  try {
    document.body.append(d);
    d.showModal();
    html.style.overflow = "hidden";
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });

    // Move initial focus softly inside dialog without jarring outline ring if pointer user
    skipBtn?.focus({ preventScroll: true });
    skipBtn?.blur();

    // Fail-open guard at 18.9s
    schedule(onSkip, INTRO_TIMING.complete + 900);

    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      onSkip();
    });
    skipBtn?.addEventListener("click", onSkip);
    window.addEventListener("pagehide", onSkip);
    window.addEventListener("keydown", onEscKey);
    reduced.addEventListener("change", onSkip);
    window.addEventListener("resize", updateDockKeyframes, { passive: true });

    // Load & decode real assets concurrently without delaying playback
    loadImage(mark, logo, "esi-mark-img");
    loadImage(get(".esi-photo"), portrait, "esi-portrait-img", (img) => {
      cue(
        img,
        [
          { transform: "scale3d(1.09, 1.09, 1) translate3d(0, 5px, 0)" },
          { transform: "scale3d(1.03, 1.03, 1) translate3d(0, -4px, 0)" },
        ],
        t.engineer + 80,
        3800,
        "cubic-bezier(0.22, 0.1, 0.25, 1)",
      );
    });
    loadImage(get(".esi-card-hero .esi-card-media"), vista, "esi-vista-img");
    loadImage(get(".esi-card-top .esi-card-media"), bny, "esi-bny-img");

    const t = INTRO_TIMING;
    const epoch = document.timeline?.currentTime ?? null;

    function cue(
      el: Element | null,
      frames: Keyframe[],
      delay: number,
      duration: number,
      easing = "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: FillMode = "both",
    ): Animation | undefined {
      if (!el) return undefined;
      const job = el.animate(frames, { delay, duration, easing, fill });
      jobs.push(job);
      if (epoch !== null) job.startTime = epoch;
      return job;
    }

    const smoothOut = "cubic-bezier(0.22, 1, 0.36, 1)";
    const cinemaEase = "cubic-bezier(0.65, 0, 0.2, 1)";
    const calmIn = "cubic-bezier(0.45, 0, 0.75, 1)";

    function sceneEnvelope(selector: string, start: number, end: number) {
      const box = get(selector);
      cue(
        box,
        [
          { opacity: 0, transform: "translate3d(0, 12px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        start,
        420,
        smoothOut,
      );
      cue(
        box,
        [
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
          { opacity: 0, transform: "translate3d(0, -20px, 0)" },
        ],
        end - 560,
        520,
        calmIn,
        "forwards",
      );
    }

    // Chapter HUD updates synchronized cleanly to chapter starts
    const chapterTimes = [
      t.signal,
      t.identity,
      t.engineer,
      t.achievements,
      t.philosophy,
      t.logoDock,
    ];
    chapterTimes.forEach((time, idx) => {
      schedule(() => {
        if (chapterLabel) chapterLabel.textContent = CHAPTER_LABELS[idx];
      }, time);
    });

    // Global delicate hairline progress bar & subtle atmosphere breath
    cue(
      progressBar,
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      0,
      t.complete,
      "linear",
    );
    cue(
      get(".esi-atmosphere"),
      [
        { opacity: 0.55, transform: "scale(0.96)" },
        { opacity: 0.95, transform: "scale(1.06)", offset: 0.5 },
        { opacity: 0.72, transform: "scale(1.02)" },
      ],
      0,
      t.complete,
      "ease-in-out",
    );
    cue(hudTop, [{ opacity: 0 }, { opacity: 1 }], 500, 500, smoothOut);
    cue(
      hudTop,
      [{ opacity: 1 }, { opacity: 0 }],
      t.logoDock,
      360,
      calmIn,
      "forwards",
    );
    cue(hudBottom, [{ opacity: 0 }, { opacity: 1 }], 500, 500, smoothOut);
    cue(
      hudBottom,
      [{ opacity: 1 }, { opacity: 0 }],
      t.heroReveal - 120,
      320,
      calmIn,
      "forwards",
    );

    // =================================================================
    // CHAPTER 01 (0.00s – 2.60s): Signal Origin & ES Monogram Sting
    // =================================================================
    cue(
      get(".esi-origin-core"),
      [
        { opacity: 0, transform: "scale(0.2)" },
        { opacity: 1, transform: "scale(1.1)", offset: 0.25 },
        { opacity: 0, transform: "scale(0.5)" },
      ],
      80,
      900,
      smoothOut,
    );
    cue(
      get(".esi-origin-ring"),
      [
        { opacity: 0, transform: "scale(0.2)" },
        { opacity: 0.85, transform: "scale(1.2)", offset: 0.28 },
        { opacity: 0, transform: "scale(4.6)" },
      ],
      80,
      1150,
      smoothOut,
    );

    cue(
      get(".esi-strand-blue"),
      [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      120,
      1750,
      "cubic-bezier(0.38, 0, 0.2, 1)",
    );
    cue(
      get(".esi-strand-copper"),
      [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      220,
      1750,
      "cubic-bezier(0.38, 0, 0.2, 1)",
    );
    // Luminous dual-layer traveling pulse (GPU-friendly, zero SVG blur filter)
    for (const sel of [".esi-strand-pulse-glow", ".esi-strand-pulse"]) {
      cue(
        get(sel),
        [
          { strokeDashoffset: 1.15, opacity: 0 },
          { opacity: sel.includes("glow") ? 0.3 : 0.95, offset: 0.08 },
          { opacity: sel.includes("glow") ? 0.26 : 0.9, offset: 0.92 },
          { strokeDashoffset: -0.25, opacity: 0 },
        ],
        280,
        2450,
        "cubic-bezier(0.42, 0, 0.25, 1)",
      );
      cue(
        get(sel),
        [
          { strokeDashoffset: 1.15, opacity: 0 },
          { opacity: sel.includes("glow") ? 0.34 : 1, offset: 0.1 },
          { opacity: sel.includes("glow") ? 0.3 : 0.95, offset: 0.88 },
          { strokeDashoffset: -0.25, opacity: 0 },
        ],
        16050,
        1550,
        "cubic-bezier(0.4, 0, 0.2, 1)",
      );
    }

    cue(
      line,
      [
        { opacity: 0.96, offset: 0 },
        { opacity: 0.96, offset: 0.12 },
        { opacity: 0.16, offset: 0.2 },
        { opacity: 0.16, offset: 0.86 },
        { opacity: 0.95, offset: 0.94 },
        { opacity: 0, offset: 1 },
      ],
      0,
      t.complete,
      "linear",
    );

    // Crisp real /mark.svg ES monogram unveil → dwell → glide to top anchor
    cue(
      mark,
      [
        { opacity: 0, clipPath: "inset(0 100% 0 0)", transform: "scale(0.84)" },
        { opacity: 1, clipPath: "inset(0 0% 0 0)", transform: "scale(1)" },
      ],
      750,
      780,
      smoothOut,
    );
    cue(
      mark,
      [
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(-35dvh) scale(0.42)" },
      ],
      2020,
      720,
      cinemaEase,
      "forwards",
    );

    // =================================================================
    // CHAPTER 02 (2.60s – 6.20s): Kinetic Identity — ESHWAR S
    // =================================================================
    sceneEnvelope(".esi-id", t.identity, t.engineer);

    const helloWrap = get(".esi-hello");
    Array.from("HELLO, I’M").forEach((ch, i) => {
      const span = document.createElement("span");
      span.textContent = ch === " " ? "\u00a0" : ch;
      span.setAttribute("aria-hidden", "true");
      helloWrap?.append(span);
      cue(
        span,
        [
          {
            transform: "translateY(112%)",
            opacity: 0,
            letterSpacing: "0.24em",
          },
          {
            transform: "translateY(0%)",
            opacity: 1,
            letterSpacing: "0.1em",
          },
        ],
        t.identity + i * 32,
        560,
        smoothOut,
      );
    });
    cue(
      get(".esi-divider"),
      [
        { transform: "scaleX(0)", opacity: 0 },
        { transform: "scaleX(1)", opacity: 1 },
      ],
      t.identity + 240,
      720,
      smoothOut,
    );

    const nameWrap = get(".esi-name");
    Array.from("ESHWAR S").forEach((letter, i) => {
      const glyph = document.createElement("span");
      if (letter === " ") {
        glyph.textContent = "\u00a0";
        glyph.style.width = "0.24em";
      } else {
        glyph.textContent = letter;
      }
      glyph.setAttribute("aria-hidden", "true");
      nameWrap?.append(glyph);
      cue(
        glyph,
        [
          {
            transform: "translate3d(0, 112%, 0) rotate(2.2deg) scale(0.96)",
            opacity: 0,
          },
          {
            transform: "translate3d(0, 0%, 0) rotate(0deg) scale(1)",
            opacity: 1,
          },
        ],
        t.identity + 460 + i * 44,
        740,
        smoothOut,
      );
    });

    cue(
      get(".esi-id-sub span"),
      [
        { transform: "translateY(105%)", opacity: 0 },
        { transform: "translateY(0%)", opacity: 1 },
      ],
      t.identity + 1150,
      620,
      smoothOut,
    );

    // =================================================================
    // CHAPTER 03 (6.20s – 10.20s): The Engineer — Arch Portrait + Disciplines
    // =================================================================
    sceneEnvelope(".esi-profile", t.engineer, t.achievements);

    cue(
      get(".esi-photo"),
      [
        { clipPath: "inset(100% 0 0 0)", opacity: 0.35 },
        { clipPath: "inset(0% 0 0 0)", opacity: 1 },
      ],
      t.engineer + 80,
      920,
      smoothOut,
    );
    cue(
      get(".esi-photo-cap"),
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      t.engineer + 520,
      580,
      smoothOut,
    );
    cue(
      get(".esi-profile-kicker span"),
      [
        { transform: "translateY(108%)", opacity: 0 },
        { transform: "translateY(0%)", opacity: 1 },
      ],
      t.engineer + 260,
      560,
      smoothOut,
    );
    cue(
      get(".esi-rail"),
      [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
      t.engineer + 420,
      1150,
      smoothOut,
    );

    d.querySelectorAll(".esi-disc-row").forEach((row, i) => {
      const delay = t.engineer + 420 + i * 240;
      cue(
        row.querySelector("em"),
        [{ opacity: 0 }, { opacity: 1 }],
        delay,
        420,
        smoothOut,
      );
      cue(
        row.querySelector("span"),
        [
          { transform: "translateY(112%)", opacity: 0 },
          { transform: "translateY(0%)", opacity: 1 },
        ],
        delay + 60,
        640,
        smoothOut,
      );
    });

    // =================================================================
    // CHAPTER 04 (10.20s – 14.10s): Proof of Work — Editorial Triptych
    // =================================================================
    sceneEnvelope(".esi-awards", t.achievements, t.philosophy);

    d.querySelectorAll(".esi-awards .esi-card").forEach((card, i) => {
      const tilt = i === 0 ? -1.2 : i === 1 ? 1.2 : -0.6;
      cue(
        card,
        [
          {
            transform: `translate3d(0, 30px, 0) rotate(${tilt}deg) scale(0.97)`,
            opacity: 0,
            clipPath: "inset(14% 0 0 0)",
          },
          {
            transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)",
            opacity: 1,
            clipPath: "inset(0% 0 0 0)",
          },
        ],
        t.achievements + 80 + i * 160,
        840,
        smoothOut,
      );
    });

    // Gentle living drift on card photography during the dwell
    d.querySelectorAll(".esi-card-media").forEach((media, i) => {
      cue(
        media,
        [{ transform: "scale(1.05)" }, { transform: "scale(1.00)" }],
        t.achievements + 120 + i * 160,
        3400,
        "cubic-bezier(0.25, 0.1, 0.25, 1)",
      );
    });

    cue(
      get(".esi-stat-accent"),
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      t.achievements + 600,
      780,
      smoothOut,
    );

    // =================================================================
    // CHAPTER 05 (14.10s – 16.50s): Engineering Philosophy
    // =================================================================
    sceneEnvelope(".esi-motto", t.philosophy, t.logoDock);

    d.querySelectorAll(".esi-motto .esi-mask > span").forEach((el, i) => {
      cue(
        el,
        [
          { transform: "translateY(112%)", opacity: 0 },
          { transform: "translateY(0%)", opacity: 1 },
        ],
        t.philosophy + 60 + i * 190,
        680,
        smoothOut,
      );
    });
    cue(
      get(".esi-scale-sweep"),
      [
        { transform: "translateX(-110%)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 0.9, offset: 0.78 },
        { transform: "translateX(115%)", opacity: 0 },
      ],
      t.philosophy + 520,
      760,
      smoothOut,
    );
    cue(
      get(".esi-scale-underline"),
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      t.philosophy + 760,
      580,
      smoothOut,
    );

    // =================================================================
    // CHAPTER 06 (16.50s – 18.00s): Shared-Element Dock & Curtain Reveal
    // =================================================================
    schedule(() => {
      html.dataset.esDocking = "true";
    }, t.logoDock);

    dockAnimation = cue(
      mark,
      [
        { transform: "translateY(-35dvh) scale(0.42)" },
        { transform: computeDockTransform() },
      ],
      t.logoDock,
      t.heroReveal - t.logoDock,
      cinemaEase,
      "forwards",
    );

    schedule(() => {
      delete html.dataset.esDocking;
      html.dataset.introState = "revealing";
      onPhase?.("revealing");
    }, t.heroReveal);

    cue(
      mark,
      [{ opacity: 1 }, { opacity: 0 }],
      t.heroReveal,
      80,
      "linear",
      "forwards",
    );

    cue(
      skipBtn,
      [{ opacity: 1 }, { opacity: 0 }],
      t.complete - 260,
      260,
      calmIn,
    );

    const curtainJob = cue(
      bg,
      [
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, -24% 100%)" },
        { clipPath: "polygon(124% 0%, 100% 0%, 100% 100%, 100% 100%)" },
      ],
      t.heroReveal,
      t.complete - t.heroReveal,
      cinemaEase,
      "forwards",
    );
    if (curtainJob) {
      curtainJob.onfinish = () => finish(true, false);
    }
  } catch (error) {
    console.warn("Intro dismissed", error);
    finish(true, false);
  }

  return () => finish(false, false);
}
