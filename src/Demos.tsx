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
    ),
    [picked, pick] = useState(0),
    [step, trigger] = useStep(5, 740),
    [ran, set] = useState(false);
  const stages = [
    "Model timeout",
    "Retry · attempt 2",
    "Retry · attempt 3",
    "Local fallback",
    "Merge session",
    "Report ready",
  ];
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
          const a = i * 1.257 - 0.34,
            x = 240 + Math.cos(a) * 168,
            y = 125 + Math.sin(a) * 94;
          return (
            <g key={title}>
              <path
                d={`M240 125L${x} ${y}`}
                stroke="currentColor"
                opacity={i === picked ? 1 : 0.4}
                strokeDasharray="6 4"
                className="flow"
              />
              <circle
                cx={x}
                cy={y}
                r={i === picked ? 10 : 5}
                fill="currentColor"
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
          fill={step < 4 ? "#8e3a22" : "#075d53"}
          stroke="currentColor"
        />
        <text x="240" y="130" fill="white" textAnchor="middle">
          {step < 4 ? "Retrying" : "Session"}
        </text>
      </svg>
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
      <code>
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
              return (
                <line
                  key={k}
                  x1={x}
                  y1={y}
                  x2={to.x}
                  y2={to.y}
                  stroke={v >= limit && to.v >= limit ? "#ff876f" : "#516397"}
                  strokeWidth="1.1"
                  opacity=".6"
                  className="flow"
                  strokeDasharray="5 6"
                />
              );
            })}
          </g>
        ))}
        {nodes.map(({ x, y, v }, i) => (
          <g key={String(i)} fill={v >= limit ? "#ff8365" : "#89b8ff"}>
            <circle cx={x} cy={y} r={v >= limit ? 19 : 10} opacity=".16" />
            <circle cx={x} cy={y} r={4 + v * 6} />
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
export function Rescue() {
  const [ledger, commit] = useState<Record<string, string>>({}),
    [step, start] = useStep(5, 650),
    [run, set] = useState(false),
    [action, select] = useState("Reattempt");
  const key = `IN-042:${action}`;
  useEffect(() => {
    if (run && step === 2)
      commit((saved) => (saved[key] ? saved : { ...saved, [key]: action }));
  }, [step, run, key, action]);
  const stages = [
    "NDR received",
    "Address valid",
    "Write committed",
    "ACK lost",
    "Read back",
    "Reconciled",
  ];
  return (
    <>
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
        />
        {[
          [38, 157],
          [146, 87],
          [229, 87],
          [290, 143],
          [359, 143],
          [420, 52],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="7"
            fill="white"
            stroke="#006952"
            strokeWidth="4"
          />
        ))}
        <g
          style={{
            transform: `translate(${[38, 146, 229, 290, 359, 420][run ? step : 0]}px,${[157, 87, 87, 143, 143, 52][run ? step : 0]}px)`,
            transition: "transform .5s",
          }}
        >
          <rect
            x="-14"
            y="-14"
            width="28"
            height="28"
            rx="5"
            fill="#fc783f"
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
    </>
  );
}
export function Chat() {
  const [body, set] = useState("Ready to ship?"),
    [rows, save] = useState<string[]>([]),
    [reject, fail] = useState(false),
    [step, start] = useStep(3, 450),
    [status, note] = useState("Mock service online"),
    [file, upload] = useStep(4, 350),
    [sent, attach] = useState(false);
  useEffect(() => {
    if (step === 2 && reject) save((list) => list.slice(0, -1));
    if (step === 3 && status === "Sending")
      note(reject ? "Rejected · rolled back" : "Acknowledged");
  }, [step, reject, status]);
  return (
    <>
      <div className="cap">
        # release <b>● Online</b>
      </div>
      <div className="chat">
        <span>Dev · 09:42</span>
        <p>The build passed. Shall we roll it out?</p>
        {rows.slice(-3).map((msg, i) => (
          <div key={String(i)}>
            {msg} {i === Math.min(rows.length, 3) - 1 && step < 2 ? "◷" : "✓"}
          </div>
        ))}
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
  const vector = notes.map(
    ([words]) =>
      words
        .split(" ")
        .filter((w) => query.toLowerCase().split(/\s+/).includes(w)).length,
  );
  const best = Math.max(...vector);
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
      <code>Term counts → [{vector.join(", ")}]</code>
      <p>
        Retrieved context →{" "}
        {best ? notes[vector.indexOf(best)][1] : "No match. Try “chat”."}
      </p>
      <p>
        In Eon, embeddings retrieve passages for Llama 3.2 to generate an
        answer. This preview shows the retrieval step using local word counts.
      </p>
    </>
  );
}
export function Fleet() {
  const [id, choose] = useState(0),
    [long, toggle] = useState(false);
  const data = [
    [12, 9, 14, 11, 16, 25],
    [20, 22, 24, 26, 29, 35],
    [7, 9, 6, 7, 8, 8],
  ][id];
  const average = long ? data.reduce((a, b) => a + b, 0) / 6 : data[5];
  const high = average > 20;
  return (
    <>
      <div className="cap">
        Community twin · Synthetic{" "}
        <b>{high ? "High emissions" : "Within limit"}</b>
      </div>
      <svg
        className="graph"
        viewBox="0 0 420 154"
        aria-label="Route lines and six emission readings"
      >
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={id === i ? 1 : 0.3}>
            <path
              d={`M12 ${i * 33 + 31}l63 -18 35 39 66 -18`}
              stroke="currentColor"
              fill="none"
              strokeWidth="4"
              strokeDasharray="8 3"
              className="flow"
            />
            <circle cx="176" cy={i * 33 + 34} r="6" fill="currentColor" />
          </g>
        ))}
        <polyline
          points={data
            .map((v, i) => [219 + 36 * i, 145 - v * 3.5].join(","))
            .join(" ")}
          fill="none"
          stroke={high ? "#ff9350" : "currentColor"}
          strokeWidth="4"
        />
      </svg>
      <div className="chips">
        {["North", "East", "West"].map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={i === id}
            onClick={() => choose(i)}
          >
            {n}
          </button>
        ))}
        <button type="button" onClick={() => toggle(!long)}>
          {long ? 30 : 5} min
        </button>
      </div>
      <p>
        Why this status? The selected window averages {average.toFixed(1)} kg
        CO₂ per sample against a 20 kg demo limit. Green Pulse uses
        deterministic calculators and demo data in the live prototype.
      </p>
    </>
  );
}
export const demos = [Vista, Sigma, Rescue, Chat, Eon, Fleet];
