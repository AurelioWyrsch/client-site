import type { Metadata } from "next";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Opening hours, address and phone number of Bäckerei Sonnenberg on the Dorfplatz in Sonnenberg.",
};

export default function ContactPage() {
  return (
    <div className="shell py-[clamp(40px,7vw,72px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Contact</h1>
      <p className="m-0 mt-5 max-w-[60ch] text-lg">
        Come by the shop, call us, or send an email. For orders, calling is fastest.
      </p>

      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        <section aria-labelledby="hours-title" className="rounded-[24px] bg-sorrell-100 p-[clamp(22px,4vw,32px)]">
          <h2 id="hours-title" className="m-0 text-[28px] leading-tight font-semibold">
            Opening hours
          </h2>
          <table className="mt-4 w-full border-collapse text-lg tabular-nums">
            <tbody>
              <tr className="border-t border-karaka/10">
                <th scope="row" className="py-2 pr-4 text-left font-normal">Monday to Friday</th>
                <td className="py-2 font-semibold">06:30–18:30</td>
              </tr>
              <tr className="border-t border-karaka/10">
                <th scope="row" className="py-2 pr-4 text-left font-normal">Saturday</th>
                <td className="py-2 font-semibold">07:00–16:00</td>
              </tr>
              <tr className="border-t border-karaka/10">
                <th scope="row" className="py-2 pr-4 text-left font-normal">Sunday</th>
                <td className="py-2 font-semibold">07:30–12:00</td>
              </tr>
            </tbody>
          </table>
          <p className="m-0 mt-4 text-[15px] text-karaka-soft">
            The café closes half an hour before the shop. Closed on 25 and 26 December and on 1 January.
          </p>
        </section>

        <section aria-labelledby="reach-title" className="rounded-[24px] bg-sorrell-100 p-[clamp(22px,4vw,32px)]">
          <h2 id="reach-title" className="m-0 text-[28px] leading-tight font-semibold">
            Call or write
          </h2>
          <p className="m-0 mt-4 font-heading text-[clamp(30px,7vw,40px)] leading-none font-semibold whitespace-nowrap">
            <a href={PHONE_HREF} className="text-copper no-underline hover:underline">
              {PHONE}
            </a>
          </p>
          <p className="m-0 mt-3 text-[15px] [overflow-wrap:anywhere]">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p className="m-0 mt-4">
            Orders for Zopf and whole cakes: call by Friday noon for the weekend, otherwise two days ahead.
          </p>
        </section>

        <section aria-labelledby="find-title" className="rounded-[24px] bg-sorrell-100 p-[clamp(22px,4vw,32px)]">
          <h2 id="find-title" className="m-0 text-[28px] leading-tight font-semibold">
            Find us
          </h2>
          <p className="m-0 mt-4 text-lg">
            Bäckerei Sonnenberg
            <br />
            Dorfplatz 3
            <br />
            6099 Sonnenberg LU
          </p>
          <p className="m-0 mt-4">
            Bus 47 from Seeblick station to Sonnenberg Dorf, then two minutes on foot. Parking behind the church.
          </p>
        </section>

        <section aria-labelledby="bank-title" className="rounded-[24px] bg-sorrell-100 p-[clamp(22px,4vw,32px)]">
          <h2 id="bank-title" className="m-0 text-[28px] leading-tight font-semibold">
            Bank details
          </h2>
          <p className="m-0 mt-4 text-lg [overflow-wrap:anywhere]">IBAN: CH56 0483 5012 3456 7800 9</p>
          <p className="m-0 mt-2 text-lg">Account holder: Bäckerei Sonnenberg</p>
        </section>
      </div>
    </div>
  );
}
