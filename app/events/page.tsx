import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Three winter events at Bäckerei Sonnenberg: a bread baking course, a Christmas market stand and an Advent apéro.",
};

const EVENTS = [
  {
    name: "Bread baking course",
    date: "Saturday 6 December",
    time: "9:00–12:00",
    details: "CHF 45",
  },
  {
    name: "Christmas market stand",
    date: "Sunday 14 December",
    time: "10:00–17:00",
    details: "on the Dorfplatz",
  },
  {
    name: "Advent apéro",
    date: "Friday 19 December",
    time: "from 17:00",
    details: "Free",
  },
];

export default function EventsPage() {
  return (
    <div className="shell max-w-[920px] py-[clamp(40px,7vw,72px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Events this winter</h1>
      <p className="m-0 mt-6 max-w-[65ch] text-lg text-karaka-soft">
        Three winter events at the bakery. Come along and join us.
      </p>
      <ul className="m-0 mt-10 list-none border-b border-karaka/15 p-0">
        {EVENTS.map((event) => (
          <li key={event.name} className="border-t border-karaka/15 py-6">
            <h2 className="m-0 text-[26px] leading-tight font-semibold">{event.name}</h2>
            <p className="m-0 mt-2">
              {event.date} · <span className="tabular-nums">{event.time}</span>
            </p>
            <p className="m-0 mt-1 text-karaka-soft">{event.details}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
