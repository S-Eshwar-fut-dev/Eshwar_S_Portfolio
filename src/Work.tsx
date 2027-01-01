import { useRef, useState } from "react";
import { projects, me, inlineVideos, projectImages } from "./data.mjs";
import { demos } from "./Demos";
import { Arrow } from "./App";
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
    "Streaming analytics",
    "I built a map and alert dashboard with two rolling windows and policy-grounded answers.",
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
      "Try at most three times with exponential backoff.",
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
    "The short window makes spikes visible. The longer view is steadier but reacts late. A simulated source makes the dashboard testable without a live fleet.",
    "Exercise late telemetry and expose the age of the last confirmed reading.",
    [
      "Pathway",
      "Telemetry",
      "Stream events",
      "Use the demo pipeline for offline testing.",
    ],
    [
      "Windows",
      "Timestamped events",
      "5 and 30 minute trends",
      "Compare short spikes with the baseline.",
    ],
    [
      "Dashboard",
      "FastAPI data",
      "Map and alerts",
      "A missing sample should not imply zero emissions.",
    ],
    [
      "Retrieval",
      "Policy and fleet context",
      "Gemini answer",
      "Check that the response is grounded in the selected fleet.",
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
  if (!items?.length) return null;
  return (
    <div
      className={`projectGallery ${slug}${items.length === 1 ? " single" : ""}`}
    >
      {items.map((item) => (
        <figure key={item.src}>
          <img loading="lazy" src={item.src} alt={item.alt} />
        </figure>
      ))}
    </div>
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
  const dlg = useRef<HTMLDialogElement>(null),
    media = useRef<HTMLVideoElement>(null);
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
        <video
          ref={media}
          controls
          preload="none"
          playsInline
          poster={poster}
        >
          <source src={video} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </dialog>
    </>
  );
}
function VistaDiagram() {
  return (
    <section
      className="vistaDiagram"
      aria-label="Vista Honeypot architecture diagram"
    >
      <div className="eyebrow">Request flow · 4 stages</div>
      <div className="vistaFlow">
        <div className="vistaNode">
          <strong>1. Classifier</strong>
          <span>Incoming turn → Scam intent</span>
        </div>
        <svg className="vistaArrow" viewBox="0 0 28 24" aria-hidden="true">
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode">
          <strong>2. Session store</strong>
          <span>Turn &amp; intent → Phase &amp; indicators</span>
        </div>
        <svg className="vistaArrow" viewBox="0 0 28 24" aria-hidden="true">
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode">
          <strong>3. Model</strong>
          <span>Phase &amp; history → Proposed reply</span>
          <small>Up to 3 retries · exponential backoff</small>
        </div>
        <svg className="vistaArrow" viewBox="0 0 28 24" aria-hidden="true">
          <path d="M2 12h22M17 5l7 7-7 7" />
        </svg>
        <div className="vistaNode">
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
    <div className={`panel ${projects[index].slug}`}>
      <div className="eyebrow">Interactive model · Local simulation</div>
      <Demo />
    </div>
  );
}
export function Portfolio() {
  return (
    <section id="work" className="wrap pad">
      <div className="workTitle">
        <h2>Selected work</h2>
        <p>
          Try a timeout, change a risk threshold or drop an acknowledgement.
        </p>
      </div>
      {projects.slice(0, 4).map((p, i) => (
        <article className={`feature ${p.slug}`} key={p.slug}>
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
          {p.slug === "rescue" && videos.rescue && (
            <InlineVideo {...videos.rescue} />
          )}
          <ProjectGallery slug={p.slug} />
        </article>
      ))}
      <div className="minor minorSingle">
        {projects.slice(4, 5).map((p) => (
          <article key={p.slug}>
            <h3>{p.title}</h3>
            <p>{highlights[4][1]}</p>
            <Links index={4} />
            <Panel index={4} />
          </article>
        ))}
      </div>
      <article className={`feature ${projects[5].slug}`}>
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
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  const [active, select] = useState(0);
  const [trade, nextStep, ...nodes] = designs[index];
  const [name, input, output, failure] = nodes[active];
  return (
    <section className={`wrap study ${p.slug}`}>
      <a href="/#work">← Selected work</a>
      <div className="feature">
        <div>
          <div className="tag">
            {p.area} · {highlights[index][0]}
          </div>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <Links index={index} detail />
        </div>
        <Panel index={index} />
        {p.slug === "rescue" && videos.rescue && (
          <InlineVideo {...videos.rescue} />
        )}
        <ProjectGallery slug={p.slug} />
      </div>
      <div className="pair">
        <article>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </article>
        <article>
          <h2>My role</h2>
          <p>{highlights[index][1]}</p>
          <p>{p.stack}</p>
        </article>
      </div>
      <div className="architecture">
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
        <article key={name}>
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
        <article>
          <h2>Trade-offs</h2>
          <p>{trade}</p>
        </article>
        <article>
          <h2>What I’d test next</h2>
          <p>{nextStep}</p>
        </article>
      </div>
      <div className="outcome">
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
      <a className="next" href={`/work/${next.slug}/`}>
        Next · {next.title} <Arrow />
      </a>
    </section>
  );
}
