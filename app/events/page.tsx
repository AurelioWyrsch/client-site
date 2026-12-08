import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Winter events at Bäckerei Sonnenberg.",
};

const EVENTS = [
  {
    name: "Bread baking course",
    when: "Saturday 6 December, 9:00 to 12:00",
    details: "CHF 45",
  },
  {
    name: "Christmas market stand",
    when: "Sunday 14 December, 10:00 to 17:00",
    details: "Find us on the Dorfplatz.",
  },
  {
    name: "Advent apéro",
    when: "Friday 19 December, from 17:00",
    details: "Free",
  },
];

export default function EventsPage() {
  return (
    <div className="shell max-w-[920px] py-[clamp(40px,7vw,72px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Winter events</h1>
      <p className="m-0 mt-6 max-w-[65ch] text-karaka-soft">Three dates for your diary this winter at Bäckerei Sonnenberg.</p>
      <ul className="m-0 mt-10 list-none border-b border-karaka/15 p-0">
        {EVENTS.map((event) => (
          <li key={event.name} className="border-t border-karaka/15 py-6">
            <h2 className="m-0 font-heading text-[22px] leading-snug font-semibold">{event.name}</h2>
            <p className="m-0 mt-2 text-karaka">{event.when}</p>
            <p className="m-0 mt-1 max-w-[65ch] text-karaka-soft">{event.details}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
