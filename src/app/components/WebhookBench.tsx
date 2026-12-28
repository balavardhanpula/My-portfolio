"use client";

import { useState } from "react";

type LogRow = { key: number; id: string; message: string; rejected?: boolean };
type Bench = { received: number; paid: string[]; log: LogRow[] };

const FIRST_EVENT = 1042;
const FIRST_INVOICE = 318;
const VISIBLE_ROWS = 5;

const invoiceNumber = (index: number) => String(FIRST_INVOICE + index).padStart(4, "0");

/* Mirrors a real receiver: check the signature first, then the event id, and only then create an invoice. */
function receive(bench: Bench, eventId: string, signatureValid: boolean): Bench {
  const received = bench.received + 1;
  const append = (message: string, rejected = false) =>
    [...bench.log, { key: received, id: eventId, message, rejected }].slice(-VISIBLE_ROWS);

  if (!signatureValid) return { ...bench, received, log: append("Bad signature. Rejected.", true) };
  if (bench.paid.includes(eventId)) return { ...bench, received, log: append("Already processed. Ignored.") };
  return {
    received,
    paid: [...bench.paid, eventId],
    log: append(`Verified. Invoice ${invoiceNumber(bench.paid.length)} created.`),
  };
}

const eventAt = (index: number) => `evt_${FIRST_EVENT + index}`;
const empty: Bench = { received: 0, paid: [], log: [] };
const initial = receive(receive(empty, eventAt(0), true), eventAt(0), true);

export default function WebhookBench() {
  const [bench, setBench] = useState(initial);

  const sendPayment = () => setBench((b) => receive(b, eventAt(b.paid.length), true));
  const sendAgain = () => setBench((b) => receive(b, b.paid[b.paid.length - 1], true));
  const forge = () => setBench((b) => receive(b, eventAt(b.paid.length), false));

  return (
    <section className="bench" aria-labelledby="bench-title">
      <div className="bench-head">
        <h2 id="bench-title">Stripe webhook receiver</h2>
        <span>Simplified model, sample data</span>
      </div>
      <div className="bench-screen">
        <dl className="bench-counts">
          <div><dt>Events received</dt><dd>{bench.received}</dd></div>
          <div><dt>Invoices created</dt><dd>{bench.paid.length}</dd></div>
        </dl>
        <div role="log" aria-label="Webhook log">
          <ol className="bench-log">
            {bench.log.map((row) => (
              <li key={row.key} className={row.rejected ? "is-rejected" : undefined}>
                <span>{row.id}</span><strong>{row.message}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="bench-keys">
        <button type="button" className="bench-key bench-key-main" onClick={sendPayment}>Send a payment</button>
        <button type="button" className="bench-key" onClick={sendAgain}>Send it again</button>
        <button type="button" className="bench-key" onClick={forge}>Forge a signature</button>
      </div>
    </section>
  );
}
