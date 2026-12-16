"use client";
import { useEffect, useState } from "react";
import { now } from "@/lib/booking";

export default function Bookings() {
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<{ time: string; free: number }[]>([]);
  useEffect(() => setDate(now().date), []);
  useEffect(() => {
    if (!date) return;
    const load = () => fetch(`/api/bookings?date=${date}`).then(r => r.json()).then(d => setSlots(d.times)).catch(() => setSlots([]));
    load();
    window.addEventListener("bookings-changed", load);
    return () => window.removeEventListener("bookings-changed", load);
  }, [date]);
  return (
    <section className="bookings">
      <h2>Free seats</h2>
      <p>Ask the table assistant to book for up to 8 people.</p>
      <label>Date <input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      {date && !slots.length && <p>Closed on this day. Pick a Tuesday to Sunday.</p>}
      <ul>{slots.map(s => <li key={s.time} className={s.free ? "" : "full"}><b>{s.time}</b> {s.free ? `${s.free} seats` : "full"}</li>)}</ul>
    </section>
  );
}
