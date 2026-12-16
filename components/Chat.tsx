"use client";
import { useEffect, useRef, useState } from "react";
import { sites, type SiteId } from "@/lib/sites";

type Source = { doc: string; heading: string; text: string };
type Msg = { role: "user" | "model"; text: string; sources?: Source[] };

export default function Chat({ site }: { site: SiteId }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const info = sites[site];
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, open]);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", text: text.trim() }];
    setMsgs(next); setInput(""); setError(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ site, messages: next.slice(-11).map(m => ({ role: m.role, text: m.text.slice(0, 1500) })) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMsgs([...next, { role: "model", text: data.answer, sources: data.sources }]);
      window.dispatchEvent(new Event("bookings-changed"));
    } catch (e) {
      setMsgs(msgs); setInput(text);
      setError(e instanceof Error && e.message ? e.message : "No connection. Check your network and send again.");
    } finally { setBusy(false); }
  }

  if (!open) return <button className="chat-open" onClick={() => setOpen(true)}>Ask the {info.agent.toLowerCase()}</button>;
  return (
    <section className="chat" aria-label={info.agent} onKeyDown={e => e.key === "Escape" && setOpen(false)}>
      <header><strong>{info.agent}</strong><button onClick={() => setOpen(false)}>Close</button></header>
      <div className="chat-log" aria-live="polite">
        <p>I answer from {info.brand}'s <a href="/documents">documents</a>. Ask in English or German.</p>
        {!msgs.length && info.ask.map(q => <button key={q} className="chip" onClick={() => send(q)}>{q}</button>)}
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.text}
          </div>
        ))}
        {busy && <p>Reading the documents…</p>}
        {error && <p role="alert">{error}</p>}
        <div ref={end} />
      </div>
      <form onSubmit={e => { e.preventDefault(); send(input); }}>
        <input autoFocus value={input} onChange={e => setInput(e.target.value)} maxLength={1500} aria-label="Your question" placeholder="Type your question" />
        <button disabled={busy}>Send</button>
      </form>
    </section>
  );
}
