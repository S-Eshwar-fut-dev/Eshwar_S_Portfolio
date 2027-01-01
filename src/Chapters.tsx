import { useEffect, useState } from "react";
import { Arrow } from "./App";
import { inlineVideos } from "./data.mjs";
import { InlineVideo } from "./Work";

const videos = inlineVideos as Partial<
  Record<"finsmart" | "rescue", { src: string; poster: string; label: string }>
>;
export function Recognition() {
  return (
    <section id="recognition">
      <div className="national">
        <div className="wrap">
          <div className="eyebrow">
            India AI Impact Summit Buildathon · 2026
          </div>
          <h2>
            National
            <br />
            <em>Top 10</em>
          </h2>
          <p>
            I led the architecture and development of Vista Honeypot in Node.js
            and GPT-4o-mini—a stateful, four-phase conversational escalation
            engine with scam-intent classification, 5-category intelligence
            extraction, three-attempt retries (1s and 2s delays), and
            deterministic JSON fallbacks to keep GUVI evaluation reports
            schema-compliant during API failures.
          </p>
          <a className="pill" href="/work/vista/">
            Inside Vista <Arrow />
          </a>
        </div>
        <div className="nationalCollage">
          <img
            className="collageFinalists"
            loading="lazy"
            src="/gallery/buildathon-finalists.jpg"
            alt="India AI Impact Buildathon finalists shown on stage"
          />
          <img
            className="collageFlags"
            loading="lazy"
            src="/gallery/summit-flags.jpg"
            alt="Eshwar standing in front of flags and the India AI Impact Summit 2026 sign"
          />
          <img
            className="collageTeam"
            loading="lazy"
            src="/delhi.webp"
            alt="Our team outside Bharat Mandapam in New Delhi"
          />
        </div>
      </div>
      <div className="paper">
        <div className="wrap pad">
          <div className="field">
            <figure>
              <img
                loading="lazy"
                src="/stage.webp"
                alt="Grand finale screen announcing top two percent qualification"
              />
              <figcaption>
                Bharat Mandapam, New Delhi · February 2026
                <br />
                Our top 2% qualification for the grand finale.
              </figcaption>
            </figure>
            <div>
              <h3>
                From 15,000+ teams
                <br />
                to the final ten.
              </h3>
              <p>
                15,000+ teams and 40,000+ builders entered. At the finale, we
                proved a live conversation could extract 5 intelligence
                categories, deduplicate session data, and submit structured JSON
                reports to the GUVI evaluation endpoint.
              </p>
              <div className="funnel">
                {[150, 20, 10].map((n, i) => (
                  <div key={n}>
                    <svg
                      viewBox={`0 0 250 ${Math.ceil(n / 25) * 10}`}
                      aria-hidden="true"
                    >
                      <defs>
                        <pattern
                          id={`dots${n}`}
                          width="10"
                          height="10"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle
                            cx="5"
                            cy="5"
                            r="3.7"
                            fill={i === 2 ? "#d04e16" : "#1e4377"}
                          />
                        </pattern>
                      </defs>
                      <rect
                        width={Math.min(n, 25) * 10}
                        height={Math.ceil(n / 25) * 10}
                        fill={`url(#dots${n})`}
                      />
                    </svg>
                    <strong>
                      {["15,000+ teams", "200 finalists", "Top 10"][i]}
                    </strong>
                  </div>
                ))}
              </div>
              <small>
                Illustration of the reported field. Each dot represents 100, 10
                and 1 team respectively.
              </small>
            </div>
          </div>
          <div className="bny">
            <div>
              <div className="eyebrow">
                Shaastra · IIT Madras · January 3, 2026
              </div>
              <h3>Second runner-up</h3>
              <h4>Bank of New York Mellon Service Design Jam </h4>
              <p>
                As Team Lead for Team HASTA LA VISTA, I guided problem
                discovery, user research framing, and rapid prototyping for an
                AI-powered personal finance tracker tailored to user personas,
                occupational context, and long-term financial goals—placing
                Second Runner-Up (Top 3) at Shaastra 2026, IIT Madras.
              </p>
            </div>
            <figure>
              <img
                loading="lazy"
                src="/madras.webp"
                alt="HASTA LA VISTA at the classroom desk during Shaastra"
              />
              <figcaption>HASTA LA VISTA · Chennai</figcaption>
            </figure>
          </div>
          {videos.finsmart && (
            <InlineVideo
              src={videos.finsmart.src}
              poster={videos.finsmart.poster}
              label={videos.finsmart.label}
              paper
            />
          )}
          <div className="extras">
            <a href="/work/sigma/">
              <strong>
                Visa AI Hackathon <Arrow />
              </strong>
              24-hour build · Sigma FraudShield 2.0
            </a>
            <div>
              <strong>LeetCode Knight</strong>2000+ rating · 450+ problems
              solved
            </div>
            <div>
              <strong>Global rank 5,942</strong>TCS CodeVita · 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const layers = [
  {
    title: "Interface",
    desc: "A send action becomes a local message before the service confirms it.",
    tools: [
      ["React", "Eoncord", "Message components and presence views"],
      ["Next.js", "Green Pulse / Route_Zero", "Dashboard and API proxies"],
      ["Zustand", "Eoncord", "Shared chat state"],
      ["TypeScript", "Eoncord", "Typed service boundaries"],
      ["JavaScript", "Vista", "Conversation logic"],
      ["Tailwind CSS", "Eoncord", "Responsive chat layout"],
    ],
  },
  {
    title: "Services",
    desc: "A request crosses an API boundary. The service validates it and decides who can act.",
    tools: [
      ["Node.js", "Vista", "Session handling"],
      ["FastAPI", "RescueLoop", "Shipment actions"],
      ["Python", "RescueLoop", "Language and recovery rules"],
      ["Express", "Practice", "HTTP routing"],
      ["Go", "Study", "Concurrent services"],
      ["gRPC", "Study", "Typed service calls"],
    ],
  },
  {
    title: "Messaging",
    desc: "An event can outlive the request. Consumers need a way to identify duplicate deliveries.",
    tools: [
      ["Webhooks", "RescueLoop", "Delivery status updates"],
      ["WebSockets", "Planned", "Live Eoncord transport"],
      ["RabbitMQ", "Study", "Queue acknowledgement"],
      ["Kafka", "Study", "Replayable event streams"],
    ],
  },
  {
    title: "Data & cache",
    desc: "The storage layer checks what was already committed before accepting a retry.",
    tools: [
      ["PostgreSQL", "CIT", "Department-level row security"],
      ["SQLite", "RescueLoop", "Encrypted audit records and outbox"],
      ["MongoDB", "Practice", "Document storage"],
      ["Redis", "Practice", "Expiring cached values"],
    ],
  },
  {
    title: "Inference",
    desc: "Retrieved context informs the model. A separate reporting layer checks its output.",
    tools: [
      [
        "RAG",
        "Green Pulse / Eon",
        "SEAI grant grounding in prototype; local retrieval in Eon",
      ],
      ["Vector embeddings", "Project Eon", "Retrieve similar passages"],
      ["Ollama", "In progress", "Jarvis local inference"],
      ["XGBoost", "Sigma", "Classify transactions"],
      ["Llama 3.2", "Project Eon", "Generate a contextual answer"],
    ],
  },
  {
    title: "Infrastructure",
    desc: "Containers make the stream processor reproducible. Scheduling and scaling are a separate concern.",
    tools: [
      [
        "Docker",
        "Route_Zero",
        "Pathway container config (main_pipeline.py uncommitted)",
      ],
      ["Kubernetes", "Planned", "Eoncord service orchestration"],
      ["AWS", "Practice", "Cloud deployments"],
      ["EKS", "Study", "Managed clusters"],
      ["Terraform", "Study", "Reproducible infrastructure"],
      ["GitHub Actions", "Practice", "Continuous integration"],
      ["Nginx", "Study", "Reverse proxy"],
      ["Jenkins", "Study", "Build automation"],
    ],
  },
  {
    title: "Algorithms",
    desc: "The same operation can have very different costs as the input grows.",
    tools: [
      ["C++", "Contests", "Graph traversal and STL data structures"],
      ["Java", "Practice", "Collections and object models"],
    ],
  },
];
function Toolbox() {
  const [selected, choose] = useState(0),
    [running, run] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (selected === 5) run(false);
      else choose(selected + 1);
    }, 1700);
    return () => clearTimeout(timer);
  }, [running, selected]);
  const layer = layers[selected];
  return (
    <section id="toolbox" className="wrap pad">
      <h2>Under the hood</h2>
      <p>
        Follow a request across six layers, drawn from different projects.
        Select a layer to inspect the tools.
      </p>
      <div className="blueprint">
        <div className="circuit">
          <svg
            viewBox="0 0 400 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M100 40H300V160H100V280H300"
              stroke="#53658a"
              fill="none"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <path
              d="M100 40H300V160H100V280H300"
              stroke="#ff9857"
              fill="none"
              strokeWidth="3"
              pathLength="5"
              strokeDasharray="5"
              strokeDashoffset={5 - Math.min(5, selected)}
            />
          </svg>
          {layers.slice(0, 6).map((l, i) => (
            <button
              type="button"
              key={l.title}
              aria-pressed={selected === i}
              onClick={() => {
                choose(i);
                run(false);
              }}
            >
              <i />
              {l.title}
            </button>
          ))}
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="pill primary"
            onClick={() => {
              if (!running) choose(0);
              run(!running);
            }}
          >
            {running ? "Pause trace" : "Run request"}
          </button>
          <button
            type="button"
            onClick={() => {
              run(false);
              choose(6);
            }}
          >
            Algorithms
          </button>
        </div>
        <article key={selected}>
          <h3>{layer.title}</h3>
          <p>{layer.desc}</p>
          {layer.tools.map(([tool, where, why]) => (
            <div className="tool" key={tool}>
              <strong>{tool}</strong>
              <small>{where}</small>
              <span>{why}</span>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
const chronology = [
  [
    "2026",
    "Competition lead",
    "I led HASTA LA VISTA to a BNY Mellon podium finish and worked on Vista Honeypot for the national AI buildathon.",
    "Top 10",
  ],
  [
    "2025",
    "Competitive programming",
    "I reached a global rank of 5,942 in TCS CodeVita. I also compete on LeetCode as a Knight.",
    "450+ solved",
  ],
  [
    "2024 – 2025",
    "Professional Certifications",
    "Earned Salesforce Certified Agentforce Specialist, NPTEL Ethical Hacking, and freeCodeCamp Responsive Web Design certifications, expanding my expertise across agentic AI, cybersecurity, and frontend engineering.",
    "3 credentials",
  ],
  [
    "Sep – Dec 2024",
    "Virtual Internships · Google & Cisco",
    "Completed AICTE's Google for Developers virtual internships in AI/ML and Android Development, alongside Cisco's Networking Virtual Internship, developing cross-domain technical expertise.",
    "3 programs",
  ],
  [
    "Jun – Sep 2024",
    "Web development · GAOTek",
    "I built reusable WordPress layouts for responsive product pages and checked cross-browser behavior and on-page SEO.",
    "100+ pages",
  ],
  [
    "Feb – Mar 2024",
    "AI/ML · YHills",
    "I trained models for handwritten digit recognition, stock price prediction and loan eligibility classification with Python and scikit-learn.",
    "3 use cases",
  ],
  [
    "Sep 2023 – Apr 2027",
    "B.Tech · Information Technology",
    "Chennai Institute of Technology, Chennai. Expected graduation in April 2027.",
    "Class of ’27",
  ],
];
export function Career() {
  return (
    <>
      <section id="about" className="paper pad">
        <div className="wrap profile">
          <div className="eyebrow">About me · Chennai, India</div>
          <h2>
            What happens
            <br />
            on the <em>retry?</em>
          </h2>
          <figure>
            <div className="aboutFrame aboutSplit">
              <div className="aboutPane">
                <img
                  className="aboutLeft"
                  loading="lazy"
                  alt="Eshwar at India Gate at night"
                  src="/portrait.webp"
                />
              </div>
              <div className="aboutPane">
                <img
                  className="aboutRight"
                  loading="lazy"
                  src="/gallery/bharat-mandapam.jpg"
                  alt="Eshwar standing outside Bharat Mandapam"
                />
              </div>
            </div>
            <figcaption>Off the clock · New Delhi</figcaption>
          </figure>
          <div>
            <p>
              I’m Eshwar, a software engineering undergraduate at Chennai
              Institute of Technology, Class of 2027. I like problems that cross
              service boundaries.
            </p>
            <p>
              In RescueLoop, a driver could get a second assignment because the
              first confirmation never arrived. That’s why I check what the
              carrier saved before retrying a request.
            </p>
            <p>
              I used to open the batting in state-level cricket. These days I
              lead student teams, compete in C++ and experiment with how much
              useful context a voice assistant can keep on a local machine.
            </p>
          </div>
        </div>
      </section>
      <Toolbox />
      <section id="journey" className="paper pad">
        <div className="wrap chron">
          <h2>
            Experience
            <br />& education
          </h2>
          <div>
            {chronology.map(([date, role, text, metric]) => (
              <article key={date}>
                <div className="eyebrow">{date}</div>
                <h3>{role}</h3>
                <p>{text}</p>
                <strong>{metric}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
type Queue = { loads: number[]; turn: number };
const initial = (): Queue => ({ loads: [0, 0, 0], turn: 0 });
function distribute(q: Queue, least: boolean) {
  const loads = q.loads.map((n) => Math.max(0, n - 1));
  const index = least ? loads.indexOf(Math.min(...loads)) : q.turn % 3;
  loads[index] += [8, 2, 3, 9, 2, 4][q.turn % 6];
  return { loads, turn: q.turn + 1 };
}
function Balance() {
  const [queues, change] = useState([initial(), initial()]);
  return (
    <>
      <p>
        One job arrives each tick. Each server clears one unit of work first.
        Compare round-robin with least outstanding work on the same uneven jobs.
      </p>
      <div className="machines">
        {queues.map(({ loads }, j) => (
          <div key={String(j)}>
            <strong>{j ? "Least work" : "Round-robin"}</strong>
            {loads.map((n, i) => (
              <div className="meter" key={String(i)}>
                <span>{"ABC"[i]}</span>
                <div>
                  <i
                    style={{
                      width: `${(100 * n) / Math.max(12, ...queues.flatMap((q) => q.loads))}%`,
                    }}
                  />
                </div>
                {n}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="actions">
        <button
          type="button"
          className="pill primary"
          onClick={() =>
            change((q) => q.map((item, i) => distribute(item, !!i)))
          }
        >
          Send job
        </button>
        <button type="button" onClick={() => change([initial(), initial()])}>
          Reset
        </button>
        <output>Tick {queues[0].turn}</output>
      </div>
    </>
  );
}
function Cache() {
  const [state, set] = useState({
    keys: [] as string[],
    hits: 0,
    requests: 0,
    last: "Waiting for a read",
  });
  return (
    <>
      <p>
        A three-slot cache keeps recent reads closest. Read a key twice to score
        a hit. A fourth unique key evicts the least recently used entry.
      </p>
      <div className="slots">
        {[0, 1, 2].map((i) => (
          <b key={i}>{state.keys[i] || "–"}</b>
        ))}
      </div>
      <output>
        {state.last} · {state.hits} hits / {state.requests} reads
      </output>
      <div className="actions">
        {["A", "B", "C", "D"].map((k) => (
          <button
            className="pill"
            type="button"
            key={k}
            onClick={() =>
              set((s) => {
                const hit = s.keys.includes(k);
                return {
                  keys: [k, ...s.keys.filter((x) => x !== k)].slice(0, 3),
                  hits: s.hits + Number(hit),
                  requests: s.requests + 1,
                  last: hit
                    ? `Hit · ${k}`
                    : `Miss · ${k}${s.keys.length === 3 ? ` evicted ${s.keys[2]}` : ""}`,
                };
              })
            }
          >
            Read {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            set({ keys: [], hits: 0, requests: 0, last: "Waiting for a read" })
          }
        >
          Reset
        </button>
      </div>
    </>
  );
}
export function Lab() {
  const [cache, toggle] = useState(false);
  return (
    <section id="lab" className="lab pad">
      <div className="wrap">
        <div>
          <div className="eyebrow">Local simulations</div>
          <h2>
            Engineering <br />
            lab
          </h2>
          <div className="actions">
            {["Load balancing", "LRU cache"].map((name, i) => (
              <button
                type="button"
                aria-pressed={!!i === cache}
                key={name}
                onClick={() => toggle(!!i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <article>{cache ? <Cache /> : <Balance />}</article>
      </div>
    </section>
  );
}
