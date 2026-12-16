import assert from "node:assert/strict";
import { bm25, loadChunks, top } from "../lib/rag.ts";
import type { SiteId } from "../lib/sites.ts";

const cases: [SiteId, string, string][] = [
  ["restaurant", "What are your opening hours?", "Opening hours"],
  ["restaurant", "Is the meat halal?", "Halal"],
  ["restaurant", "i didn't like food", "If you did not like the food"],
  ["restaurant", "the taste", "Taste is not right"],
  ["restaurant", "it was too spicy", "Too spicy"],
  ["restaurant", "my food was cold", "Food was cold, late or wrong"],
];
let failed = 0;
for (const [site, q, want] of cases) {
  const chunks = await loadChunks(site);
  const got = top(chunks, bm25(q, chunks), 3).map(c => c.heading);
  const ok = got.includes(want);
  if (!ok) failed++;
  console.log(ok ? "PASS" : "FAIL", site, q, "->", got.join(" | "));
}
assert.equal(failed, 0);

// Booking rules
const { check, create, now, weekday } = await import("../lib/booking.ts");
const next = (name: string) => {
  for (let i = 1; ; i++) {
    const d = new Date(Date.parse(now().date) + i * 864e5).toISOString().slice(0, 10);
    if (weekday(d) === name) return d;
  }
};
const book: Parameters<typeof create>[0] = [];
const eight = { date: next("Tuesday"), time: "19:00", people: 8, name: "Test" };
assert.equal(create(book, eight).booked, true);
for (const name of ["B", "C"]) assert.equal(create(book, { ...eight, name }).booked, true);
assert.equal(create(book, { ...eight, name: "D" }).booked, false); // 6 seats left
assert.equal(check(book, { ...eight, people: 9 }).available, false);
assert.equal(check(book, { ...eight, date: next("Monday") }).available, false);
assert.equal(check(book, { ...eight, date: next("Saturday") }).available, false);
console.log("PASS booking rules");
