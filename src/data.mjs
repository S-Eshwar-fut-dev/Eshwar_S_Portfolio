export const me = {
  name: "Eshwar S",
  email: "eshwar0211@gmail.com",
  github: "https://github.com/S-Eshwar-fut-dev",
  linkedin: "https://www.linkedin.com/in/eshwar-s-28a944290/",
  resume: "/Eshwar-S.pdf",
  role: "Full-Stack Engineer/Applied AI/Backend Systems",
};
export const projects = [
  {
    slug: "vista",
    title: "Vista Honeypot",
    area: "Agentic AI",
    repo: "Vista_Honeypot_Final",
    summary: "Turning scam conversations into structured evidence.",
    problem:
      "A payment handle might appear once, several replies into a conversation. If the model fails on the next turn, the evidence still has to reach the evaluator.",
    decision:
      "I kept the conversation state separate from the model response. A four-phase engine classifies intent and carries evidence forward across turns. The reporting layer deduplicates five categories of indicators and validates the JSON before submission.",
    result:
      "National Top 10 at the India AI Impact Summit Buildathon 2026. The agent uses three attempts (1s and 2s delays, linear backoff in code) and a deterministic fallback when parsing fails.",
    stack: "Node.js · GPT-4o-mini · REST · JSON",
  },
  {
    slug: "sigma",
    title: "Sigma FraudShield 2.0",
    area: "Machine learning",
    repo: "Fraudsheild",
    summary: "Finding fraud in the connections between transactions.",
    problem:
      "Only 492 of the 284,807 transactions in the ULB dataset were fraudulent. A model could ignore every one and still look accurate.",
    decision:
      "I used precision–recall area to guide 50 Optuna trials. The experiments combined XGBoost with transaction velocity, geographic anomalies and Node2Vec graph features. SHAP helps explain which signals pushed a score higher.",
    result:
      "Reported offline experimental evaluation on 284,807 transactions (492 fraud): PR-AUC 0.8353 · ROC-AUC 0.9897 · Precision 0.8837 · Recall 0.7170 · F1 0.7917. Dataset and trained model artifacts are git-ignored; results reflect the Visa hackathon project rather than live production traffic.",
    stack: "Python · XGBoost · Optuna · Node2Vec · SHAP",
  },
  {
    slug: "rescue",
    title: "RescueLoop",
    area: "Logistics",
    repo: "RescueLoop",
    demo: "https://rescueloop-uqn0.onrender.com/",
    summary: "Giving a failed delivery a second chance.",
    problem:
      "A recipient can fix a missed delivery in one message. A carrier timeout makes it hard to know whether that change was saved.",
    decision:
      "I built a multilingual agent that resolves address corrections, payment changes and reattempt dates. It checks serviceability, writes to the carrier sandbox and reads back the shipment. Idempotent writes and an encrypted outbox let the agent reconcile uncertain changes.",
    result:
      "300 of 300 development replays passed. The local mock transport measured 120.83 ms p95 per turn. Five action smoke tests passed against the live sandbox.",
    stack: "Python · FastAPI · SQLite · Webhooks",
  },
  {
    slug: "eoncord",
    title: "Eoncord",
    area: "Real-time UI",
    repo: "Discord-Frontend",
    summary: "Making chat feel instant on an uncertain connection.",
    problem:
      "Waiting for a server reply after every send makes a chat feel slow. Showing a message as final before it arrives can mislead the sender.",
    decision:
      "I put optimistic changes in client state behind a typed service layer. Virtualized lists keep long conversations manageable. Lazy history loading, upload feedback, typing indicators and presence views share the same interface.",
    result:
      "Working frontend with mock services and rollback. Live WebSockets, connection recovery, independent backend services and Kubernetes orchestration are planned.",
    stack: "Next.js · React · TypeScript · Zustand · Tailwind CSS",
  },
  {
    slug: "eon",
    title: "Project Eon",
    area: "Local AI",
    summary: "Bringing retrieved context into a local assistant.",
    problem:
      "A local model cannot recall a note it has never seen. Passing every note into each prompt would quickly exhaust the context window.",
    decision:
      "I used vector embeddings to retrieve passages relevant to a query and added those passages to the Llama 3.2 prompt. The boundary between retrieval and inference makes it possible to inspect the context separately.",
    result:
      "Retrieval prototype. Jarvis, the next iteration using Ollama, is in development. Voice interaction, persistent context and device control are ongoing design work.",
    stack: "Llama 3.2 · Vector embeddings · RAG",
  },
  {
    slug: "routezero",
    title: "Green Pulse",
    area: "Community energy",
    repo: "Route_Zero",
    demo: "https://greenpulse-rho.vercel.app/",
    summary: "Decarbonising the street as one shared community energy twin.",
    problem:
      "Solo retrofits leave renters and energy-poor households behind. On the sample 8-home Camden Row street (5 owners, 3 renters), 3 homes are flagged energy-poor—including No.26 (BER F)—and cannot retrofit alone.",
    decision:
      "Designed an 8-act interactive 3D community energy twin with a Home Lab what-if simulator (insulation, heat pump, solar PV, battery, EV charger), an equity-weighted collective optimiser (group-buy savings, SEAI grant stacking, whole-life carbon cap), and a simulated street VPP orchestrator dashboard with a 24-hour energy balance, flexibility market curve, and credit ledger.",
    result:
      "Live conceptual prototype at greenpulse-rho.vercel.app using deterministic €/kWh calculators and demo data (8 homes, 140k data points, shared 40 kWh battery hub, 22% group-buy discount, €61k stacked SEAI grants in the model). Not yet wired to live smart meters or DSO markets; next steps are an SEAI-backed pilot, live meter/market integration, and an independent bias audit.",
    stack:
      "Interactive 3D twin · Deterministic calculators · Multi-agent simulation · Community dashboard",
  },
];

/**
 * Optional inline demo videos. Add entries only once compressed MP4s and
 * poster images are placed in public/demos/ (never link untrimmed originals).
 * Expected shapes:
 *   finsmart: { src: "/demos/finsmart.mp4", poster: "/demos/finsmart-poster.jpg", label: "FinSmart AI Advisor demo" }
 *   rescue:   { src: "/demos/rescue.mp4",   poster: "/demos/rescue-poster.jpg",   label: "RescueLoop demo" }
 */
export const inlineVideos = {};

export const projectImages = {
  rescue: [
    {
      src: "/projects/rescueloop-chat.png",
      alt: "RescueLoop delivery assistant chat confirming a morning reattempt",
    },
    {
      src: "/projects/rescueloop-ops.png",
      alt: "RescueLoop recovery command center showing 1450 NDR shipments",
    },
  ],
  eoncord: [
    {
      src: "/projects/eoncord-login.png",
      alt: "Eoncord sign-in screen showing email, masked password, and Google and GitHub buttons",
    },
    {
      src: "/projects/eoncord-chat.png",
      alt: "Eoncord chat interface showing channels, status selector, messages, and member list",
    },
  ],
  routezero: [
    {
      src: "/projects/routezero-greenpulse.jpg",
      alt: "Green Pulse 3D community energy twin showing connected homes and the Horizon summary panel",
    },
  ],
};
