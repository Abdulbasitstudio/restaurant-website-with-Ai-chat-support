import { free, times } from "@/lib/booking";
import { bookings } from "@/lib/store";

export const dynamic = "force-dynamic";
// Returns seat counts only, never guest names.
export function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return Response.json({ times: [] }, { status: 400 });
  return Response.json({ times: times(date).map(time => ({ time, free: free(bookings, date, time) })) });
}
