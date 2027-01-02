import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Arrow } from "./App";
import { demos } from "./Demos";
import { inlineVideos, me, projectImages, projects } from "./data.mjs";

const highlights = [
  [
    "National Top 10",
    "I built a four-phase agent that keeps evidence across turns, even if the model times out.",
  ],
  [
    "0.8353 PR-AUC · offline",
    "I trained a classifier to find rare fraud in 284,807 transactions and explored graph signals that single payments miss.",
  ],
  [
    "300 / 300 local replays",
    "I connected multilingual requests to a carrier sandbox and reconciled uncertain writes after dropped acknowledgements.",
  ],
  [
    "Frontend · mock services",
    "I built a messaging client that shows new messages immediately and retracts them if a send fails.",
  ],
  [
    "Local AI prototype",
    "I paired retrieval with Llama 3.2. The next iteration, Jarvis, explores local voice control with Ollama.",
  ],
  [
    "Conceptual prototype · demo data",
    "I built an interactive 3D community energy twin that models retrofits, shared solar storage, and fairness-weighted savings across an 8-home street.",
  ],
];

const designs = [
  [
    "Short sessions limit the time available to verify indicators. I used bounded retries to protect response time. A fallback can preserve existing evidence but cannot reliably interpret a new message.",
    "Measure recovery by failure type and test how often evidence is duplicated across sessions.",
    [
      "Classifier",
      "Incoming turn",
      "Scam intent",
      "Ambiguous turns need further context.",
    ],
    [
      "Session store",
      "Turn and intent",
      "Phase and indicators",
      "Keep prior findings when the new turn is incomplete.",
    ],
    [
      "Model",
      "Phase and history",
      "Proposed reply",
      "Try at most three times with 1s and 2s delays (linear backoff).",
    ],
    [
      "Reporter",
      "Known indicators",
      "Deduplicated JSON",
      "Fall back to deterministic fields on malformed output.",
    ],
  ],
  [
    "Optimizing precision alone misses fraud. Lowering the threshold catches more cases but increases review load. The graph experiment adds relationship context and makes leakage checks essential.",
    "Run time-based splits, check calibration by cohort and compare against a model with graph features removed.",
    [
      "Features",
      "Transaction history",
      "Velocity and location signals",
      "Use past observations to avoid looking ahead.",
    ],
    [
      "Graph",
      "Related entities",
      "Node2Vec features",
      "An isolated node offers little relationship evidence.",
    ],
    [
      "XGBoost",
      "Feature vectors",
      "Risk scores",
      "Check rare-class performance with precision–recall area.",
    ],
    [
      "Review",
      "Score and threshold",
      "Decision and SHAP factors",
      "Investigate false positives as well as missed fraud.",
    ],
  ],
  [
    "A repeat write can schedule two deliveries. I used idempotency keys and read-back verification to distinguish a lost response from a lost update. Extra reads consume part of the shared 30 requests per minute.",
    "Measure pending outbox age and rehearse longer carrier outages with delayed webhooks.",
    [
      "Intake",
      "Failed delivery webhook",
      "Tenant and shipment",
      "Isolate shipment access by tenant.",
    ],
    [
      "Language rules",
      "Recipient response",
      "Requested change",
      "Stop when the address or intent is ambiguous.",
    ],
    [
      "TMS adapter",
      "Validated action",
      "Carrier write",
      "Keep a stable action key on retries.",
    ],
    [
      "Reconciler",
      "Stored shipment",
      "Verified outcome",
      "Compare state and preserve unresolved actions in the outbox.",
    ],
  ],
  [
    "The optimistic path trades certainty for perceived speed. I isolated service calls from rendering so a mock rejection can restore the last confirmed thread. Virtualization cuts DOM work but complicates preserving the reading position.",
    "Connect WebSockets, reconcile after reconnects and test out-of-order acknowledgements before moving to independent services.",
    [
      "Composer",
      "Text or file",
      "Pending item",
      "Validate input before inserting it.",
    ],
    [
      "Zustand",
      "Client action",
      "Optimistic state",
      "Keep enough state to undo the insert.",
    ],
    [
      "Mock service",
      "Typed request",
      "Accept or reject",
      "Roll back a rejected local echo.",
    ],
    [
      "Message list",
      "History and state",
      "Visible messages",
      "Lazy-load older pages and preserve scroll position.",
    ],
  ],
  [
    "Retrieval reduces prompt size, but a bad retrieval can make an answer less useful. The local example exposes the selection step so missing context is obvious.",
    "Measure first-token latency and add low-confidence clarification before integrating voice.",
    [
      "Query",
      "User text",
      "Search input",
      "Ask for a useful query when empty.",
    ],
    [
      "Embedding",
      "Search input",
      "Query vector",
      "Keep index and query models compatible.",
    ],
    [
      "Retriever",
      "Vector",
      "Candidate notes",
      "Inspect low-relevance matches.",
    ],
    [
      "Llama 3.2",
      "Notes and query",
      "Contextual response",
      "A clarification path is planned for missing context.",
    ],
  ],
  [
    "The prototype uses deterministic calculators and demo data so every bill, carbon, and credit figure can be inspected without live smart-meter hardware. Real utility adoption still needs DSO market access, consent flows, and independent bias auditing.",
    "Run an SEAI-backed pilot with a real energy community, connect live smart-meter and DSO market feeds, and complete an independent bias audit.",
    [
      "Ingest & diagnose",
      "8-home street demo data",
      "Heat-loss & energy-poverty map",
      "Flags 3 energy-poor homes (including BER F) unable to retrofit solo.",
    ],
    [
      "Home Lab simulator",
      "Device & upgrade toggles",
      "Bill, carbon & self-sufficiency",
      "Deterministic €/kWh calculators show trade-offs before committing.",
    ],
    [
      "Collective optimiser",
      "Street needs & SEAI grants",
      "Equity-weighted retrofit plan",
      "Applies whole-life carbon caps to prevent over-retrofit.",
    ],
    [
      "Street VPP & ledger",
      "Rooftop solar & 40 kWh hub",
      "P2P sharing & credit priority",
      "Demo-only market dispatch; live smart meters and DSO feeds are next.",
    ],
  ],
] as const;

type ProjectEntry = (typeof projects)[number] & {
  video?: string;
  poster?: string;
};
type InlineVideoEntry = { src: string; poster: string; label: string };
const videos = inlineVideos as Partial<
  Record<"finsmart" | "rescue", InlineVideoEntry>
>;
const galleries = projectImages as Record<
  string,
  Array<{ src: string; alt: string }>
>;

export function InlineVideo({
  src,
  poster,
  label,
  paper = false,
}: InlineVideoEntry & { paper?: boolean }) {
  return (
    <figure className={`inlineDemo${paper ? " onPaper" : ""}`}>
      {/* biome-ignore lint/a11y/useMediaCaption: captions track added once trimmed recordings are supplied */}
      <video
        controls
        preload="none"
        playsInline
        poster={poster}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </figure>
  );
}

function ProjectGallery({ slug }: { slug: string }) {
  const items = galleries[slug];
  const dlg = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [idx, setIdx] = useState(0);

  if (!items?.length) return null;
  const active = items[idx] ?? items[0];

  function openAt(i: number, btn: HTMLButtonElement) {
    openerRef.current = btn;
    setIdx(i);
    dlg.current?.showModal();
  }

  return (
    <>
      <div
        className={`projectGallery ${slug}${items.length === 1 ? " single" : ""}`}
      >
        {items.map((item, i) => (
          <figure
            key={item.src}
            data-reveal="mask"
            data-reveal-order={String(i)}
          >
            <button
              type="button"
              className="galleryBtn"
              aria-label={`Expand image: ${item.alt}`}
              onClick={(e) => openAt(i, e.currentTarget)}
            >
              <img loading="lazy" src={item.src} alt={item.alt} />
            </button>
          </figure>
        ))}
      </div>
      <dialog
        ref={dlg}
        className="lightboxModal"
        aria-label="Expanded project screenshot"
        onClose={() => openerRef.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) dlg.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && items.length > 1) {
            setIdx((n) => (n + 1) % items.length);
          } else if (e.key === "ArrowLeft" && items.length > 1) {
            setIdx((n) => (n - 1 + items.length) % items.length);
          }
        }}
      >
        <div className="videoBar">
          <strong>
            Screenshot {idx + 1} / {items.length}
          </strong>
          <button type="button" onClick={() => dlg.current?.close()}>
            Close ×
          </button>
        </div>
        <img className="lightboxImg" src={active.src} alt={active.alt} />
        <div className="lightboxFoot">
          <span>{active.alt}</span>
          {items.length > 1 && (
            <div className="lightboxNav">
              <button
                type="button"
                onClick={() =>
                  setIdx((n) => (n - 1 + items.length) % items.length)
                }
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setIdx((n) => (n + 1) % items.length)}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

function DemoVideo({
  title,
  video,
  poster,
}: {
  title: string;
  video: string;
  poster?: string;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  function stop() {
    media.current?.pause();
  }
  return (
    <>
      <button
        type="button"
        className="demoTrigger"
        onClick={() => dlg.current?.showModal()}
      >
        Watch demo
      </button>
      <dialog
        ref={dlg}
        className="videoModal"
        aria-label={`${title} demo recording`}
        onClose={stop}
        onKeyDown={(e) => {
          if (e.key === "Escape") stop();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dlg.current?.close();
        }}
      >
        <div className="videoBar">
          <strong>{title} · Demo</strong>
          <button
            type="button"
            onClick={() => {
              stop();
              dlg.current?.close();
            }}
          >
            Close ×
          </button>
        </div>
        {/* biome-ignore lint/a11y/useMediaCaption: captions track is supplied alongside each demo video once uploaded */}
        <video ref={media} controls preload="none" playsInline poster={poster}>
          <source src={video} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </dialog>
    </>
  );
}

const walkthroughSteps = [
  {
    id: "request",
    tag: "01 · Request",
    title: "Multilingual delivery recovery request enters RescueLoop.",
    meta: "IN-042 · “Naalai delivery” → Reattempt · 0 writes · 0 reads",
  },
  {
    id: "committed",
    tag: "02 · Committed",
    title:
      "Carrier accepts and saves the reattempt action with an idempotency key.",
    meta: "Key IN-042:Reattempt stored · 1 write · 0 reads",
  },
  {
    id: "ack-lost",
    tag: "03 · ACK lost",
    title:
      "The acknowledgement drops in transit. The UI enters an uncertain state.",
    meta: "No blind retry · outbox holds unresolved action · 1 write · 0 reads",
  },
  {
    id: "reconciled",
    tag: "04 · Reconciled",
    title:
      "A read-back verifies the committed state. Zero duplicate deliveries created.",
    meta: "State matches key IN-042:Reattempt · 1 write · 1 read · 0 duplicates",
  },
] as const;

function RetryWalkthrough({ skipHref }: { skipHref: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const stageRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mq = window.matchMedia(
      "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;

    function compute() {
      frame = 0;
      if (!mq.matches || !track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.72);
      const raw = (window.innerHeight * 0.25 - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      const next = Math.min(3, Math.floor(clamped * 4));
      if (next !== stageRef.current) {
        stageRef.current = next;
        setStage(next);
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(compute);
    }

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const current = walkthroughSteps[stage];
  const packetX = [90, 390, 265, 240][stage];
  const packetY = stage === 2 ? 120 : stage === 3 ? 168 : 74;
  const packetFill =
    stage === 2 ? "#ff9057" : stage === 3 ? "#79b8ff" : "#a8ebca";

  return (
    <div className="retryWalkthrough" data-motion-region="">
      <div ref={trackRef} className="retryWalkTrack">
        <div className="retryWalkSticky" data-spotlight="">
          <div className="retryWalkHead">
            <div>
              <div className="eyebrow">
                Illustrative local simulation · RescueLoop flow
              </div>
              <h4>What if the acknowledgement never arrives?</h4>
            </div>
            <a className="skipWalk" href={skipHref}>
              Skip walkthrough ↓
            </a>
          </div>

          <div className="retryWalkGrid">
            <svg
              className="retryDiagram"
              viewBox="0 0 480 218"
              role="img"
              aria-label={`RescueLoop flow state ${current.tag}: ${current.title}`}
            >
              {/* Forward request path */}
              <path
                d="M90 74H390"
                stroke="#43607f"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              />
              <path
                d="M90 74H390"
                stroke="#a8ebca"
                strokeWidth="3"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={stage >= 1 ? 0 : 0.65}
                style={{ transition: "stroke-dashoffset 450ms ease" }}
              />
              {/* Dropped ACK return path */}
              <path
                d="M390 120H90"
                stroke={stage === 2 ? "#ff9057" : "#3a4f69"}
                strokeWidth="2.5"
                strokeDasharray="6 5"
                className={stage === 2 ? "flow" : undefined}
              />
              {/* Read-back reconcile path */}
              <path
                d="M90 168H390"
                stroke={stage === 3 ? "#79b8ff" : "#2f445c"}
                strokeWidth="2.6"
                strokeDasharray={stage === 3 ? "none" : "4 6"}
              />

              {/* Nodes */}
              <g transform="translate(90, 74)">
                <rect
                  x="-58"
                  y="-24"
                  width="116"
                  height="48"
                  rx="10"
                  fill="#0f1e31"
                  stroke="#79b8ff"
                  strokeWidth="1.6"
                />
                <text
                  y="-2"
                  fill="#edf4ff"
                  textAnchor="middle"
                  style={{ fontSize: "12px", fontWeight: 700 }}
                >
                  RescueLoop
                </text>
                <text
                  y="14"
                  fill="#9eb8dc"
                  textAnchor="middle"
                  style={{ fontSize: "10px" }}
                >
                  FastAPI + Outbox
                </text>
              </g>

              <g transform="translate(240, 74)">
                <rect
                  x="-54"
                  y="-20"
                  width="108"
                  height="40"
                  rx="8"
                  fill="#0d1c2e"
                  stroke={stage >= 1 ? "#a8ebca" : "#516a87"}
                  strokeWidth="1.5"
                />
                <text
                  y="4"
                  fill="#d8efe3"
                  textAnchor="middle"
                  style={{ fontSize: "10px" }}
                >
                  Idempotency Key
                </text>
              </g>

              <g transform="translate(390, 74)">
                <rect
                  x="-58"
                  y="-24"
                  width="116"
                  height="48"
                  rx="10"
                  fill={stage >= 1 ? "#0c2b24" : "#0f1e31"}
                  stroke={stage >= 1 ? "#a8ebca" : "#587394"}
                  strokeWidth="1.8"
                />
                <text
                  y="-2"
                  fill="#edf7f2"
                  textAnchor="middle"
                  style={{ fontSize: "12px", fontWeight: 700 }}
                >
                  Carrier TMS
                </text>
                <text
                  y="14"
                  fill="#9fd6be"
                  textAnchor="middle"
                  style={{ fontSize: "10px" }}
                >
                  {stage >= 1 ? "Write saved" : "Sandbox ready"}
                </text>
              </g>

              {/* ACK lost X marker */}
              <g
                transform="translate(240, 120)"
                opacity={stage === 2 ? 1 : 0.25}
              >
                <g
                  className="retryAckWarn"
                  data-live={stage === 2 ? "true" : undefined}
                >
                  <circle
                    r="13"
                    fill="#2e1309"
                    stroke="#ff9057"
                    strokeWidth="2"
                  />
                  <path
                    d="M-5 -5l10 10M5 -5l-10 10"
                    stroke="#ffbe9d"
                    strokeWidth="2"
                  />
                </g>
              </g>

              {/* Read-back label */}
              <text
                x="240"
                y="194"
                fill={stage === 3 ? "#b5d9ff" : "#7188a8"}
                textAnchor="middle"
                style={{ fontSize: "10px" }}
              >
                {stage === 3
                  ? "Read-back GET confirms committed state · 0 duplicate writes"
                  : "Read-back verification path"}
              </text>

              {/* Moving packet */}
              <g
                className="retryPacket"
                style={{ transform: `translate(${packetX}px, ${packetY}px)` }}
              >
                <circle r="13" fill={packetFill} opacity="0.22" />
                <circle r="6" fill={packetFill} />
              </g>
            </svg>

            <div className="retryStepList">
              {walkthroughSteps.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className="retryStepBtn"
                  data-state={s.id}
                  aria-current={stage === i ? "step" : undefined}
                  style={
                    {
                      "--step-color":
                        s.id === "ack-lost"
                          ? "#ff9057"
                          : s.id === "reconciled"
                            ? "#79b8ff"
                            : "#a8ebca",
                    } as CSSProperties
                  }
                  onClick={() => {
                    stageRef.current = i;
                    setStage(i);
                  }}
                >
                  <strong>{s.tag}</strong>
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="retryWalkFoot">
            <span>{current.meta}</span>
            <div className="retryProgressRail" aria-hidden="true">
              <i style={{ transform: `scaleX(${(stage + 1) / 4})` }} />
            </div>
          </div>
        </div>
      </div>
      <div id={skipHref.slice(1)} />
    </div>
  );
}

function VistaDiagram() {
  return (
    <section
      className="vistaDiagram"
      data-reveal=""
      aria-label="Vista Honeypot architecture diagram"
    >
      <div className="eyebrow">Request flow · 4 stages</div>
      <div className="vistaFlow">
        <div className="vistaNode" style={{ "--vn": 0 } as CSSProperties}>
          <strong>1. Classifier</strong>
          <span>Incoming turn → Scam intent</span>
        </div>
        <svg
          className="vistaArrow"
          style={{ "--vn": 0 } as CSSProperties}
          viewBox="0 0 28 24"
          aria-hidden="true"
        >
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode" style={{ "--vn": 1 } as CSSProperties}>
          <strong>2. Session store</strong>
          <span>Turn &amp; intent → Phase &amp; indicators</span>
        </div>
        <svg
          className="vistaArrow"
          style={{ "--vn": 1 } as CSSProperties}
          viewBox="0 0 28 24"
          aria-hidden="true"
        >
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode" style={{ "--vn": 2 } as CSSProperties}>
          <strong>3. Model</strong>
          <span>Phase &amp; history → Proposed reply</span>
          <small>Up to 3 attempts · 1s / 2s delays</small>
        </div>
        <svg
          className="vistaArrow"
          style={{ "--vn": 2 } as CSSProperties}
          viewBox="0 0 28 24"
          aria-hidden="true"
        >
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode" style={{ "--vn": 3 } as CSSProperties}>
          <strong>4. Reporter</strong>
          <span>Known indicators → Deduplicated JSON</span>
          <small>Deterministic fallback on malformed output</small>
        </div>
      </div>
    </section>
  );
}

function Links({ index, detail = false }: { index: number; detail?: boolean }) {
  const p = projects[index] as ProjectEntry;
  return (
    <div className="actions">
      {!detail && (
        <a className="pill" href={`/work/${p.slug}/`}>
          Case study <Arrow />
        </a>
      )}
      {p.video && p.slug !== "rescue" && (
        <DemoVideo title={p.title} video={p.video} poster={p.poster} />
      )}
      {p.repo && <a href={`${me.github}/${p.repo}`}>GitHub ↗</a>}
      {p.demo && <a href={p.demo}>Demo ↗</a>}
    </div>
  );
}

function Panel({ index }: { index: number }) {
  const Demo = demos[index];
  return (
    <div
      className={`panel ${projects[index].slug}`}
      data-spotlight=""
      data-motion-region=""
    >
      <div className="eyebrow">Interactive model · Local simulation</div>
      <Demo />
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="work" className="wrap pad">
      <div className="workTitle" data-reveal="">
        <h2>Selected work</h2>
        <p>
          Try a timeout, change a risk threshold or drop an acknowledgement.
        </p>
      </div>
      {projects.slice(0, 4).map((p, i) => (
        <article
          className={`feature ${p.slug}`}
          key={p.slug}
          data-reveal=""
          data-motion-region=""
        >
          <div>
            <div className="tag">
              {p.area} · {highlights[i][0]}
            </div>
            <h3>{p.title}</h3>
            <p>
              {p.summary} {highlights[i][1]}
            </p>
            <Links index={i} />
          </div>
          <Panel index={i} />
          {p.slug === "rescue" && (
            <RetryWalkthrough skipHref="#rescue-after-walk" />
          )}
          {p.slug === "rescue" && videos.rescue && (
            <InlineVideo {...videos.rescue} />
          )}
          <ProjectGallery slug={p.slug} />
        </article>
      ))}
      <div className="minor minorSingle">
        {projects.slice(4, 5).map((p) => (
          <article key={p.slug} data-reveal="" data-motion-region="">
            <h3>{p.title}</h3>
            <p>{highlights[4][1]}</p>
            <Links index={4} />
            <Panel index={4} />
          </article>
        ))}
      </div>
      <article
        className={`feature ${projects[5].slug}`}
        data-reveal=""
        data-motion-region=""
      >
        <div>
          <h3>{projects[5].title}</h3>
          <p>{highlights[5][1]}</p>
          <Links index={5} />
        </div>
        <Panel index={5} />
        <ProjectGallery slug={projects[5].slug} />
      </article>
    </section>
  );
}

export function Study({ index }: { index: number }) {
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [active, select] = useState(0);
  const [trade, nextStep, ...nodes] = designs[index];
  const [name, input, output, failure] = nodes[active];
  return (
    <section className={`wrap study ${p.slug}`}>
      <a href="/#work">← Selected work</a>
      <div className="feature">
        <div data-intro="study-top">
          <div className="tag">
            {p.area} · {highlights[index][0]}
          </div>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <Links index={index} detail />
        </div>
        <div data-intro="study-panel">
          <Panel index={index} />
        </div>
        {p.slug === "rescue" && (
          <RetryWalkthrough skipHref="#rescue-study-after" />
        )}
        {p.slug === "rescue" && videos.rescue && (
          <InlineVideo {...videos.rescue} />
        )}
        <ProjectGallery slug={p.slug} />
      </div>
      <div className="pair">
        <article data-reveal="" data-reveal-order="0">
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </article>
        <article data-reveal="" data-reveal-order="1">
          <h2>My role</h2>
          <p>{highlights[index][1]}</p>
          <p>{p.stack}</p>
        </article>
      </div>
      <div className="architecture" data-reveal="">
        <h2>System architecture</h2>
        <p>{p.decision}</p>
        {p.slug === "vista" && <VistaDiagram />}
        <div className="stages">
          {nodes.map(([title], i) => (
            <button
              key={title}
              type="button"
              aria-pressed={active === i}
              onClick={() => select(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <article key={name} data-spotlight="">
          <h3>{name}</h3>
          <div className="io">
            <div>
              <small>Input</small>
              {input}
            </div>
            <div>
              <small>Output</small>
              {output}
            </div>
            <div>
              <small>Failure handling</small>
              {failure}
            </div>
          </div>
        </article>
      </div>
      <div className="pair">
        <article data-reveal="" data-reveal-order="0">
          <h2>Trade-offs</h2>
          <p>{trade}</p>
        </article>
        <article data-reveal="" data-reveal-order="1">
          <h2>What I’d test next</h2>
          <p>{nextStep}</p>
        </article>
      </div>
      <div className="outcome" data-reveal="">
        <h2>Outcome</h2>
        <p>{p.result}</p>
        {p.slug === "rescue" && (
          <a
            className="retryNoteLink"
            href="/writing/what-happens-on-the-retry/"
          >
            Read: What happens on the retry? <Arrow />
          </a>
        )}
        {index === 1 && (
          <div className="scores">
            {[
              ["PR-AUC", 0.8353],
              ["ROC-AUC", 0.9897],
              ["Precision", 0.8837],
              ["Recall", 0.717],
              ["F1", 0.7917],
            ].map(([metric, v]) => (
              <div key={metric}>
                {metric}
                <meter aria-label={String(metric)} value={+v} />
                {(+v).toFixed(4)}
              </div>
            ))}
          </div>
        )}
      </div>
      <a className="next" href={`/work/${next.slug}/`} data-reveal="">
        Next · {next.title} <Arrow />
      </a>
    </section>
  );
}
