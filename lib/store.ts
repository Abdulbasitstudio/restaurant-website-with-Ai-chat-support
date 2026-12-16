// Demo storage in server memory: it resets on restart. Use a database for a real restaurant.
import type { Booking } from "./booking";
const g = globalThis as typeof globalThis & { bookings?: Booking[] };
export const bookings = (g.bookings ??= []);
