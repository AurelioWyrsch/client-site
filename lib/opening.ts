export type OpeningRow = {
  /** Label shown on the site, e.g. "Mon–Fri". */
  days: string;
  /** Days this row covers: 0 = Sunday … 6 = Saturday. */
  weekdays: number[];
  /** Opening time, e.g. "06:00–18:30". */
  hours: string;
};

const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** The current weekday, day name and minute of the day in the bakery's time zone. */
function nowInSonnenberg(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayName = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", weekday: "long" }).format(now);
  return {
    weekday: WEEKDAY_INDEX[get("weekday")] ?? 0,
    dayName,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function parseHours(hours: string) {
  const match = hours.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const [, h1, m1, h2, m2] = match.map(Number) as [number, number, number, number, number];
  return { opens: h1 * 60 + m1, closes: h2 * 60 + m2 };
}

/** Today's opening row and whether the bakery is open right now. */
export function openingToday(rows: OpeningRow[], now = new Date()) {
  const { weekday, dayName, minutes } = nowInSonnenberg(now);
  const today = rows.find((row) => row.weekdays.includes(weekday));
  const range = today ? parseHours(today.hours) : null;
  const isOpen = range !== null && minutes >= range.opens && minutes < range.closes;
  return { today, dayName, isOpen };
}
