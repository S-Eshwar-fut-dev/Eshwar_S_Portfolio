import { useEffect, useState } from "react";

function useStep(end: number, delay = 600) {
  const [step, set] = useState(end);
  useEffect(() => {
    if (step >= end) return;
    const timer = setTimeout(() => set(step + 1), delay);
    return () => clearTimeout(timer);
  }, [step, end, delay]);
  return [step, () => set(0)] as const;
}

const evidence = [
  ["Payment", "upi", "sample@demo"],
  ["Domain", "domain", "claim.invalid"],
  ["Phone", "phone", "+91 XXXX 0123"],
  ["Account", "account", "DEMO-018"],
  ["Keywords", "keyword", "urgent payment"],
];

export function Vista() {
  const [session, record] = useState(() =>
    Object.fromEntries(evidence.map(([, key, value]) => [key, value])),
  );
  const [picked, pick] = useState(0);
  const [step, trigger] = useStep(5, 740);
  const [ran, set] = useState(false);

  const stages = [
    "Model timeout",
    "Retry · attempt 2",
    "Retry · attempt 3",
    "Local fallback",
    "Merge session",
    "Report ready",
  ];

  const railState = (i: number) => {
    if (!ran) return undefined;
    if (i > step) return undefined;
    if (i <= 2) return step < 4 ? "fail" : "done";
    if (i === 3) return step < 4 ? "fallback" : "done";
    return "done";
  };

  return (
    <>
      <div className="cap">
        Vista / Session 027 <b>{!ran ? "Intent classified" : stages[step]}</b>
      </div>
      <svg viewBox="0 0 480 250" className="graph" aria-hidden="true">
        {[46, 77, 103].map((r) => (
          <circle
            key={r}
            cx="240"
            cy="125"
            r={r}
            stroke="currentColor"
            fill="none"
            opacity=".2"
            strokeDasharray="3 5"
          />
        ))}
        {evidence.map(([title], i) => {
          const a = i * 1.257 - 0.34;
          const x = 240 + Math.cos(a) * 168;
          const y = 125 + Math.sin(a) * 94;
          return (
            <g key={title}>
              <path
                d={`M240 125L${x} ${y}`}
                stroke={i === picked && step < 4 ? "#ff8a5c" : "currentColor"}
                opacity={i === picked ? 1 : 0.4}
                strokeWidth={i === picked ? 2 : 1.2}
                strokeDasharray="6 4"
                className="flow"
              />
              {i === picked && (
                <circle
                  cx={x}
                  cy={y}
                  r="17"
                  fill="none"
                  stroke={step < 4 ? "#ff8a5c" : "#71ffe1"}
                  opacity="0.4"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={i === picked ? 10 : 5}
                fill={i === picked && step < 4 ? "#ff8a5c" : "currentColor"}
              />
              <text x={x} y={y + 24} fill="white" textAnchor="middle">
                {title}
              </text>
            </g>
          );
        })}
        <circle
          cx="240"
          cy="125"
          r="44"
          fill={step < 3 ? "#8e3a22" : step === 3 ? "#7a5314" : "#075d53"}
          stroke={step < 3 ? "#ff956e" : "currentColor"}
          strokeWidth={step < 4 ? 2.2 : 1.2}
        />
        <text x="240" y="130" fill="white" textAnchor="middle">
          {step < 3 ? "Retrying" : step === 3 ? "Fallback" : "Session"}
        </text>
      </svg>
      <div className="retryStepsRail" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} data-state={railState(i)} />
        ))}
      </div>
      <div className="chips">
        {evidence.map(([title], i) => (
          <button
            key={title}
            type="button"
            aria-pressed={i === picked}
            onClick={() => pick(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <code key={picked} className="vistaCode">
        {JSON.stringify({
          [evidence[picked][1]]: session[evidence[picked][1]],
        })}
      </code>
      <div className="cap">
        <button
          type="button"
          className="demoButton"
          disabled={step < 5}
          onClick={() => {
            record((current) => ({
              ...current,
              [evidence[picked][1]]: evidence[picked][2],
            }));
            set(true);
            trigger();
          }}
        >
          Trigger timeout
        </button>
        <output>
          {ran ? `${stages[step]} · ` : ""}
          {Object.keys(session).length} retained
        </output>
      </div>
    </>
  );
}

const scores = [
  0.06, 0.1, 0.38, 0.25, 0.52, 0.11, 0.17, 0.08, 0.91, 0.86, 0.8, 0.63, 0.71,
  0.98, 0.13, 0.46, 0.21, 0.3, 0.09, 0.61, 0.23, 0.59, 0.06, 0.72,
];

export function Sigma() {
  const [limit, set] = useState(0.55);
  const flagged = scores.filter((v) => v >= limit).length;
  const nodes = scores.map((v, i) => ({
    v,
    x: 55 + Math.floor(i / 8) * 175 + Math.cos(i * 2.3) * (32 + (i % 4) * 10),
    y: 115 + Math.sin(i * 2.3) * (42 + (i % 5) * 10),
  }));
  return (
    <>
      <div className="cap">
        Risk graph · Synthetic <b>{flagged} / 24 flagged</b>
      </div>
      <svg className="graph" viewBox="-18 0 500 230" aria-hidden="true">
        {nodes.map(({ x, y, v }, i) => (
          <g key={String(i)}>
            {[1, 3, 6].map((k) => {
              const to = nodes[(i + k) % 24];
              const cluster = v >= limit && to.v >= limit;
              return (
                <line
                  key={k}
                  x1={x}
                  y1={y}
                  x2={to.x}
                  y2={to.y}
                  stroke={cluster ? "#ff876f" : "#516397"}
                  strokeWidth={cluster ? "1.8" : "1.1"}
                  opacity={cluster ? "0.9" : "0.48"}
                  className="flow"
                  strokeDasharray="5 6"
                />
              );
            })}
          </g>
        ))}
        {nodes.map(({ x, y, v }, i) => (
          <g key={String(i)} fill={v >= limit ? "#ff8365" : "#89b8ff"}>
            <circle
              cx={x}
              cy={y}
              r={v >= limit ? 20 : 10}
              opacity={v >= limit ? ".22" : ".14"}
            />
            <circle cx={x} cy={y} r={v >= limit ? 5 + v * 6 : 4 + v * 5} />
          </g>
        ))}
      </svg>
      <label>
        Review threshold · {limit.toFixed(2)}
        <input
          type="range"
          min=".05"
          max=".99"
          step=".01"
          value={limit}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p>
        Coral nodes go to review. A lower threshold typically catches more fraud
        and sends more genuine payments for review.
      </p>
    </>
  );
}

const rescueStops: Array<[number, number]> = [
  [38, 157],
  [146, 87],
  [229, 87],
  [290, 143],
  [359, 143],
  [420, 52],
];

export function Rescue() {
  const [ledger, commit] = useState<Record<string, string>>({});
  const [step, start] = useStep(5, 650);
  const [run, set] = useState(false);
  const [action, select] = useState("Reattempt");
  const key = `IN-042:${action}`;

  useEffect(() => {
    if (run && step === 2) {
      commit((saved) => (saved[key] ? saved : { ...saved, [key]: action }));
    }
  }, [step, run, key, action]);

  const stages = [
    "NDR received",
    "Address valid",
    "Write committed",
    "ACK lost",
    "Read back",
    "Reconciled",
  ];
  const currentPos = rescueStops[run ? step : 0];
  const progress = run ? step / 5 : 0;

  return (
    <div id="rescue-demo">
      <div className="cap">
        Shipment / IN-042 <b>{run ? stages[step] : "Delivery failed"}</b>
      </div>
      <svg className="graph map" viewBox="0 0 480 214" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={String(i)}
            d={`M${i * 55 - 70} -10l-36 235 M0 ${i * 32 - 70}l480 48`}
            stroke="#a6bdb4"
            strokeWidth="3"
            opacity=".48"
          />
        ))}
        <path
          d="M-10 118Q100 60 205 153T500 140"
          fill="none"
          stroke="#8acee5"
          strokeWidth="23"
        />
        <path
          d="M38 157 L95 157 146 87 229 87 290 143 359 143 420 52"
          fill="none"
          stroke="#006952"
          strokeWidth="6"
          strokeLinejoin="round"
          opacity=".35"
        />
        <path
          d="M38 157 L95 157 146 87 229 87 290 143 359 143 420 52"
          fill="none"
          stroke={run && step === 3 ? "#d04e16" : "#006952"}
          strokeWidth="6"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - progress}
          style={{
            transition: "stroke-dashoffset 480ms cubic-bezier(.16,1,.3,1)",
          }}
        />
        {rescueStops.map(([x, y], i) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="7"
            fill={
              run && i === 3 && step === 3
                ? "#fc783f"
                : run && i <= step
                  ? i >= 4
                    ? "#0ea371"
                    : "#006952"
                  : "white"
            }
            stroke={run && i === 3 && step === 3 ? "#7a2307" : "#006952"}
            strokeWidth="4"
          />
        ))}
        <g
          style={{
            transform: `translate(${currentPos[0]}px,${currentPos[1]}px)`,
            transition: "transform 480ms cubic-bezier(.16,1,.3,1)",
          }}
        >
          <rect
            x="-14"
            y="-14"
            width="28"
            height="28"
            rx="5"
            fill={run && step === 3 ? "#d04e16" : "#fc783f"}
            stroke="#092f26"
            strokeWidth="2"
          />
          <path d="M-13 -4H13M0-14V2" stroke="#092f26" strokeWidth="2" />
        </g>
      </svg>
      <div className="chips">
        {["Reattempt", "Address edit", "Change payment"].map((a) => (
          <button
            key={a}
            type="button"
            disabled={run && step < 5}
            aria-pressed={action === a}
            onClick={() => {
              select(a);
              set(false);
            }}
          >
            {a}
          </button>
        ))}
      </div>
      <p>
        {action === "Reattempt"
          ? "“Naalai delivery” → Deliver tomorrow"
          : action === "Address edit"
            ? "“Naya pata” → Validate the new postcode"
            : "“Pay online” → Switch from cash on delivery"}
      </p>
      {run && (
        <div className="rescueStageRow" aria-hidden="true">
          {step >= 2 && (
            <span className="rescuePill" data-kind="commit">
              Write committed
            </span>
          )}
          {step === 3 && (
            <span className="rescuePill" data-kind="lost">
              ACK lost · uncertain
            </span>
          )}
          {step >= 4 && (
            <span className="rescuePill" data-kind="read">
              Read-back verified
            </span>
          )}
        </div>
      )}
      <div className="cap">
        <button
          type="button"
          disabled={run && step < 5}
          className="demoButton"
          onClick={() => {
            set(true);
            start();
          }}
        >
          Lose acknowledgement
        </button>
        <output>
          {run && ledger[key] ? "1 write" : "0 writes"} ·{" "}
          {run && step >= 4 ? "1 read" : "0 reads"}
        </output>
      </div>
    </div>
  );
}

export function Chat() {
  const [body, set] = useState("Ready to ship?");
  const [rows, save] = useState<string[]>([]);
  const [reject, fail] = useState(false);
  const [step, start] = useStep(3, 450);
  const [status, note] = useState("Mock service online");
  const [file, upload] = useStep(4, 350);
  const [sent, attach] = useState(false);

  useEffect(() => {
    if (step === 2 && reject) save((list) => list.slice(0, -1));
    if (step === 3 && status === "Sending") {
      note(reject ? "Rejected · rolled back" : "Acknowledged");
    }
  }, [step, reject, status]);

  return (
    <>
      <div className="cap">
        # release <b>● Online</b>
      </div>
      <div className="chat">
        <span>Dev · 09:42</span>
        <p>The build passed. Shall we roll it out?</p>
        {rows.slice(-3).map((msg, i) => {
          const isLast = i === Math.min(rows.length, 3) - 1;
          const pending = isLast && step < 2;
          const rejecting = pending && step === 1 && reject;
          return (
            <div
              key={`${i}-${msg}`}
              className="msgRow"
              data-status={rejecting ? "rejected" : pending ? "pending" : "ack"}
            >
              {msg} {pending ? "◷" : "✓"}
            </div>
          );
        })}
        <small>{step < 2 ? "Dev is typing…" : status}</small>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!body.trim() || step !== 3) return;
          save((list) => [...list, body]);
          note("Sending");
          start();
        }}
      >
        <input
          aria-label="Message"
          maxLength={75}
          value={body}
          onChange={(e) => set(e.target.value)}
        />
        <button
          type="submit"
          disabled={step !== 3 || !body.trim()}
          className="demoButton"
        >
          Send
        </button>
      </form>
      <div className="cap">
        <label>
          <input
            type="checkbox"
            checked={reject}
            disabled={step !== 3}
            onChange={(e) => fail(e.target.checked)}
          />{" "}
          Reject send
        </label>
        <button
          type="button"
          onClick={() => {
            attach(true);
            upload();
          }}
        >
          Mock upload {sent ? `${file * 25}%` : "+"}
        </button>
      </div>
      {sent && (
        <div className="uploadBar" aria-hidden="true">
          <i style={{ transform: `scaleX(${file * 0.25})` }} />
        </div>
      )}
    </>
  );
}

const notes = [
  ["chat message send", "Eoncord rolls back a rejected message."],
  ["delivery retry parcel", "RescueLoop checks the carrier record."],
  ["fraud transaction card", "Sigma scores transaction risk."],
];

export function Eon() {
  const [query, set] = useState("delivery retry");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const vector = notes.map(
    ([words]) => words.split(" ").filter((w) => terms.includes(w)).length,
  );
  const best = Math.max(...vector);
  const bestIdx = best ? vector.indexOf(best) : -1;

  return (
    <>
      <div className="cap">Local retrieval · toy model</div>
      <input
        aria-label="Retrieval query"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <div className="chips">
        {notes.map(([key]) => (
          <button key={key} type="button" onClick={() => set(key)}>
            {key.split(" ")[0]}
          </button>
        ))}
      </div>
      <div className="eonTerms" aria-hidden="true">
        {notes.map(([key], i) => (
          <div
            className="eonTerm"
            key={key}
            data-best={bestIdx === i ? "true" : undefined}
          >
            <span>{key.split(" ")[0]}</span>
            <strong>{vector[i]}</strong>
          </div>
        ))}
      </div>
      <code>Term counts → [{vector.join(", ")}]</code>
      <p key={`${bestIdx}-${best}`} className="eonMatch">
        Retrieved context →{" "}
        {bestIdx >= 0 ? notes[bestIdx][1] : "No match. Try “chat”."}
      </p>
      <p>
        In Eon, embeddings retrieve passages for Llama 3.2 to generate an
        answer. This preview shows the retrieval step using local word counts.
      </p>
    </>
  );
}

const homeDemands = [2.6, 2.2, 3.1, 2.0, 2.4, 1.9, 2.3, 1.9];
const homeSolars = [4.0, 3.5, 4.5, 3.0, 3.0, 2.0, 2.0, 2.0];
const baselineDemand = homeDemands.reduce((a, b) => a + b, 0); // 18.4 kWh
const sampleGeneration = homeSolars.reduce((a, b) => a + b, 0); // 24.0 kWh

export function GreenPulse() {
  const [retrofit, setRetrofit] = useState(false);
  const [solarEnabled, setSolar] = useState(true);
  const [batteryEnabled, setBattery] = useState(true);

  const capacity = 40;
  const demand = retrofit ? baselineDemand * 0.82 : baselineDemand;
  const generation = solarEnabled ? sampleGeneration : 0;
  const initialCharge = batteryEnabled ? 6 : 0;

  const surplus = Math.max(0, generation - demand);
  const shortage = Math.max(0, demand - generation);

  const charge = batteryEnabled
    ? Math.min(capacity - initialCharge, surplus)
    : 0;
  const discharge = batteryEnabled ? Math.min(initialCharge, shortage) : 0;

  const finalCharge = initialCharge + charge - discharge;
  const gridImport = shortage - discharge;
  const gridExport = surplus - charge;

  const statusLabel =
    gridImport > 0.01
      ? `Importing ${gridImport.toFixed(1)} kWh`
      : gridExport > 0.01
        ? `Exporting ${gridExport.toFixed(1)} kWh`
        : charge > 0.01
          ? "Self-powered · charging hub"
          : "Balanced interval";

  const hubX = 240;
  const hubY = 122;

  return (
    <>
      <div className="cap">
        Community twin · Synthetic <b>{statusLabel}</b>
      </div>
      <div className="gpTwin">
        <svg
          className="graph"
          viewBox="0 0 480 222"
          aria-label="Simplified 8-home community energy twin with shared battery hub and grid connection"
        >
          {/* Grid node at top center */}
          <g transform="translate(240, 26)">
            <rect
              x="-34"
              y="-14"
              width="68"
              height="26"
              rx="6"
              fill="#0d1c15"
              stroke={
                gridImport > 0.01
                  ? "#ff9d64"
                  : gridExport > 0.01
                    ? "#72e5ae"
                    : "#5a7462"
              }
              strokeWidth="1.6"
            />
            <text
              x="0"
              y="3"
              fill="#e4f2de"
              textAnchor="middle"
              fontSize="11"
              style={{ fontSize: "11px" }}
            >
              Grid
            </text>
          </g>

          {/* Grid <-> Hub line */}
          <line
            x1={hubX}
            y1="40"
            x2={hubX}
            y2={hubY - 31}
            stroke={
              gridImport > 0.01
                ? "#ff9d64"
                : gridExport > 0.01
                  ? "#72e5ae"
                  : "#475c4f"
            }
            strokeWidth={gridImport > 0.01 || gridExport > 0.01 ? "2.6" : "1.4"}
            strokeDasharray="6 5"
            className={
              gridImport > 0.01 || gridExport > 0.01 ? "flow" : undefined
            }
          />

          {/* 8 simplified homes in two arcs around shared hub */}
          {homeDemands.map((_, i) => {
            const leftSide = i < 4;
            const row = i % 4;
            const hx = leftSide
              ? 48 + (row === 1 || row === 2 ? 22 : 0)
              : 432 - (row === 1 || row === 2 ? 22 : 0);
            const hy = 58 + row * 42;
            const lineColor = solarEnabled
              ? "#d2fa82"
              : discharge > 0.01
                ? "#72e5ae"
                : "#7a9380";
            return (
              <g key={String(i)}>
                <path
                  d={`M${hx + (leftSide ? 18 : -18)} ${hy}Q${(hx + hubX) / 2} ${hy * 0.65 + hubY * 0.35} ${hubX + (leftSide ? -31 : 31)} ${hubY}`}
                  fill="none"
                  stroke={lineColor}
                  strokeWidth={solarEnabled || discharge > 0.01 ? "2" : "1.2"}
                  opacity={solarEnabled || discharge > 0.01 ? "0.8" : "0.38"}
                  strokeDasharray="5 5"
                  className={
                    solarEnabled || discharge > 0.01 ? "flow" : undefined
                  }
                />
                <rect
                  x={hx - 18}
                  y={hy - 12}
                  width="36"
                  height="24"
                  rx="4"
                  fill={retrofit ? "#183326" : "#15231b"}
                  stroke={retrofit ? "#72e5ae" : "#6b8573"}
                  strokeWidth={retrofit ? "1.8" : "1.1"}
                />
                {solarEnabled && (
                  <path
                    d={`M${hx - 14} ${hy - 12}h28`}
                    stroke="#d2fa82"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                )}
                <text
                  x={hx}
                  y={hy + 4}
                  fill="#eaf6e4"
                  textAnchor="middle"
                  style={{ fontSize: "10px" }}
                >
                  H{i + 1}
                </text>
              </g>
            );
          })}

          {/* Shared 40 kWh Battery Hub */}
          <g transform={`translate(${hubX}, ${hubY})`}>
            <circle
              r="39"
              fill="#0c261b"
              stroke={batteryEnabled ? "#d2fa82" : "#4f6257"}
              strokeWidth="2"
              opacity={batteryEnabled ? "0.32" : "0.18"}
            />
            <circle
              r="31"
              fill={batteryEnabled ? "#133627" : "#141d18"}
              stroke={batteryEnabled ? "#d2fa82" : "#5e7066"}
              strokeWidth="2.2"
            />
            <rect
              x="-16"
              y="13"
              width="32"
              height="5"
              rx="2.5"
              fill="#08130e"
            />
            <rect
              x="-16"
              y="13"
              width={Math.max(0, (finalCharge / capacity) * 32)}
              height="5"
              rx="2.5"
              fill={charge > 0.01 ? "#d2fa82" : "#72e5ae"}
            />
            <text
              y="-6"
              fill="#f3ffe8"
              textAnchor="middle"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              {batteryEnabled ? `${finalCharge.toFixed(1)}` : "OFF"}
            </text>
            <text
              y="6"
              fill="#a8cfa1"
              textAnchor="middle"
              style={{ fontSize: "8.5px" }}
            >
              {batteryEnabled ? `/ ${capacity} kWh` : "No hub"}
            </text>
          </g>

          <text
            x="240"
            y="206"
            fill="#9ec098"
            textAnchor="middle"
            style={{ fontSize: "10px" }}
          >
            8 simplified homes · sample interval energy balance
          </text>
        </svg>
      </div>

      <div className="gpStats">
        <div className="gpStat">
          <small>Demand</small>
          <strong>{demand.toFixed(1)} kWh</strong>
        </div>
        <div className="gpStat">
          <small>Solar</small>
          <strong>{generation.toFixed(1)} kWh</strong>
        </div>
        <div className="gpStat">
          <small>Hub charge</small>
          <strong>
            {finalCharge.toFixed(1)} / {capacity}
          </strong>
        </div>
        <div className="gpStat">
          <small>{gridExport > 0.01 ? "Grid export" : "Grid import"}</small>
          <strong>
            {(gridExport > 0.01 ? gridExport : gridImport).toFixed(1)} kWh
          </strong>
        </div>
      </div>

      <div className="chips">
        <button
          type="button"
          aria-pressed={retrofit}
          onClick={() => setRetrofit((v) => !v)}
        >
          Retrofit (-18%)
        </button>
        <button
          type="button"
          aria-pressed={solarEnabled}
          onClick={() => setSolar((v) => !v)}
        >
          Rooftop solar
        </button>
        <button
          type="button"
          aria-pressed={batteryEnabled}
          onClick={() => setBattery((v) => !v)}
        >
          Shared battery
        </button>
      </div>
      <p className="gpNote">
        Synthetic, simplified demo data for one sample interval. Losses, battery
        power limits, and actual tariffs are not modeled—values are illustrative
        and not measured real-world energy savings.
      </p>
    </>
  );
}

export const demos = [Vista, Sigma, Rescue, Chat, Eon, GreenPulse];
