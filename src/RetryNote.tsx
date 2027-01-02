import { Arrow } from "./App";
import { me, projects } from "./data.mjs";

const rescue = projects.find((p) => p.slug === "rescue");

export function RetryNote() {
  return (
    <section className="wrap study rescue retryNote">
      <a href="/work/rescue/">← RescueLoop case study</a>
      <div className="retryHeader" data-intro="study-top">
        <div className="tag">
          Engineering note · RescueLoop · {rescue?.stack}
        </div>
        <h1>What happens on the retry?</h1>
        <p className="retryLead">
          A recipient can fix a missed delivery in a single message—for example,
          “Naalai delivery” to reattempt tomorrow, “Naya pata” to validate a new
          postcode, or “Pay online” to switch from cash on delivery. The hard
          part begins when the carrier times out after receiving the update.
          Without knowing whether the write landed, blindly retrying can
          schedule two deliveries or assign a driver twice.
        </p>
      </div>

      <div className="retrySection" data-reveal="">
        <h2>How RescueLoop handles the path</h2>
        <ol className="retrySteps">
          <li>
            <strong>Intake</strong> — A failed delivery webhook identifies the
            tenant and shipment, isolating access by tenant.
          </li>
          <li>
            <strong>Language rules</strong> — Parses the recipient’s reply into
            an address correction, payment change, or reattempt date, and stops
            when the address or intent is ambiguous.
          </li>
          <li>
            <strong>Serviceability and TMS adapter</strong> — Checks
            serviceability, then writes to the carrier sandbox using a stable
            idempotency key so retries refer to the same action.
          </li>
          <li>
            <strong>Reconciler</strong> — Reads back the stored shipment to
            distinguish a lost response from a lost update. Unresolved actions
            remain in an encrypted SQLite outbox alongside encrypted audit
            records.
          </li>
        </ol>
      </div>

      <div className="pair">
        <article data-reveal="" data-reveal-order="0">
          <h2>The trade-off</h2>
          <p>
            Read-back verification avoids assuming a timeout means failure, but
            extra reads consume part of the shared 30 requests per minute rate
            limit budget per key.
          </p>
        </article>
        <article data-reveal="" data-reveal-order="1">
          <h2>What was measured</h2>
          <ul className="retryList">
            <li>
              300 of 300 development replays passed (local mock transport).
            </li>
            <li>
              120.83 ms p95 per turn measured on the local mock transport.
            </li>
            <li>
              5 action smoke tests passed against the live TMS sandbox
              (reattempt, address, prepaid, rto, opt_out) with zero duplicate
              timeline entries.
            </li>
          </ul>
        </article>
      </div>

      <div className="outcome" data-reveal="">
        <h2>What I’d test next</h2>
        <p>
          Measure pending outbox age and rehearse longer carrier outages with
          delayed webhooks.
        </p>
        <div className="actions">
          <a className="pill" href="/work/rescue/">
            RescueLoop case study <Arrow />
          </a>
          {rescue?.repo && <a href={`${me.github}/${rescue.repo}`}>GitHub ↗</a>}
          {rescue?.demo && <a href={rescue.demo}>Demo ↗</a>}
        </div>
      </div>
    </section>
  );
}
