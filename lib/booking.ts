// Booking rules. The assistant can only book through these functions, so it cannot overbook.
export type Booking = { ref: string; date: string; time: string; people: number; name: string };
export const SEATS = 30;
const SITTING = 90; // minutes a table is occupied

export function now() {
  const [date, time] = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Berlin" }).split(" ");
  return { date, time: time.slice(0, 5) };
}
const day = (date: string) => new Date(`${date}T12:00:00Z`);
export const weekday = (date: string) => day(date).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
const validDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(day(d).getTime()) && day(d).toISOString().startsWith(d);
const minutes = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);

export function times(date: string): string[] {
  const d = day(date).getUTCDay();
  if (d === 1) return []; // closed on Monday
  const first = d === 0 || d === 6 ? 12 * 60 : 17 * 60;
  return Array.from({ length: (21 * 60 - first) / 30 + 1 }, (_, i) => first + i * 30)
    .map(m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`);
}

// Sample reservations, so busy evenings behave like a real book.
const busy = (date: string): [string, number][] =>
  day(date).getUTCDay() === 6 ? [["19:00", 30]] : day(date).getUTCDay() === 5 ? [["19:30", 24]] : [];

export function free(book: Booking[], date: string, time: string) {
  const taken = [...busy(date), ...book.filter(b => b.date === date).map(b => [b.time, b.people] as [string, number])]
    .filter(([t]) => Math.abs(minutes(t) - minutes(time)) < SITTING)
    .reduce((sum, [, people]) => sum + people, 0);
  return Math.max(0, SEATS - taken);
}

export function check(book: Booking[], { date, time, people }: { date: string; time: string; people: number }) {
  const no = (reason: string, otherTimes: string[] = []) => ({ available: false, reason, otherTimes });
  if (!validDate(String(date))) return no("Give the date as YYYY-MM-DD.");
  if (!Number.isInteger(people) || people < 1) return no("Say how many people are coming.");
  if (people > 8) return no("Online booking is for up to 8 people. For 9 to 20, email table@anarkitchen.example at least 5 days ahead.");
  const today = now();
  const last = new Date(day(today.date).getTime() + 90 * 864e5).toISOString().slice(0, 10);
  if (date < today.date || date > last) return no(`Bookings are open from ${today.date} to ${last}.`);
  const slots = times(date);
  if (!slots.length) return no("The restaurant is closed on Mondays.");
  const open = slots.filter(t => (date > today.date || t > today.time) && free(book, date, t) >= people);
  if (open.includes(time)) return { available: true, weekday: weekday(date), freeSeats: free(book, date, time) };
  const near = [...open].sort((a, b) => Math.abs(minutes(a) - minutes(time)) - Math.abs(minutes(b) - minutes(time))).slice(0, 4);
  return no(slots.includes(time) ? "That time is full or already past." : `Bookable times are ${slots[0]} to ${slots.at(-1)}, every 30 minutes.`, near);
}

export function create(book: Booking[], input: { date: string; time: string; people: number; name: string }) {
  const name = String(input.name ?? "").trim().slice(0, 60);
  if (!name) return { booked: false, reason: "A name is needed for the booking." };
  const result = check(book, input);
  if (!result.available) return { booked: false, ...result };
  const { date, time, people } = input;
  const same = book.find(b => b.date === date && b.time === time && b.name === name && b.people === people);
  if (same) return { booked: true, ...same };
  const booking = { ref: `AK-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, date, time, people, name };
  book.push(booking);
  return { booked: true, ...booking };
}

const slot = { date: { type: "string", description: "YYYY-MM-DD" }, time: { type: "string", description: "HH:MM, 24-hour" }, people: { type: "integer" } };
export const tools = [
  { name: "check_availability", description: "Check whether a table is free. Returns other times if not.",
    inputSchema: { type: "object", properties: slot, required: ["date", "time", "people"] } },
  { name: "create_booking", description: "Book the table. Only after the guest has confirmed date, time, number of people and name.",
    inputSchema: { type: "object", properties: { ...slot, name: { type: "string" } }, required: ["date", "time", "people", "name"] } },
];
export const run = (book: Booking[], name: string, input: any) =>
  name === "check_availability" ? check(book, input) : name === "create_booking" ? create(book, input) : { error: "Unknown tool" };

export const bookingRules = () => {
  const today = now();
  return `\n\nBOOKING\nYou can book tables for 1 to 8 people with the tools. Now it is ${weekday(today.date)} ${today.date}, ${today.time} in Munich. Collect date, time, number of people and a name, asking only for what is missing. Always check availability with the tool, never guess. Read the details back and get a clear yes before create_booking. Only say a table is booked if the tool returned booked: true, and give the reference. If a time is full, offer the other times. You cannot change or cancel bookings: refer the guest to the email address.`;
};
