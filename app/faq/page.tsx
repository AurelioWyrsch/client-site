import type { Metadata } from "next";
import { PHONE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Ordering a Zopf for Sunday, allergens, payment, parking and more at Bäckerei Sonnenberg.",
};

const QUESTIONS = [
  {
    question: "Can I order a Zopf or a cake for Sunday?",
    answer: `Yes. Call us on ${PHONE} by Friday noon and we'll keep it for you. Whole cakes need two days' notice.`,
  },
  {
    question: "Do you label allergens?",
    answer: "Yes. Every item on our menu page lists its allergens. If you have a severe allergy, please ask us in the shop.",
  },
  {
    question: "Do you have gluten-free bread?",
    answer:
      "Not at the moment. We bake with wheat, spelt and rye every day, so we can't promise that anything is free of gluten traces.",
  },
  {
    question: "How can I pay?",
    answer: "Cash, debit and credit cards, and TWINT.",
  },
  {
    question: "Is there parking?",
    answer: "Yes, behind the church, two minutes' walk from the shop. Bus 47 stops at Sonnenberg Dorf.",
  },
  {
    question: "Can I bring my dog to the café?",
    answer: "Of course, on a lead. We have a water bowl by the door.",
  },
  {
    question: "Do you deliver?",
    answer: "Not yet, but you can order by phone and pick up your order in the shop.",
  },
];

export default function FaqPage() {
  return (
    <div className="shell max-w-[920px] py-[clamp(40px,7vw,72px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Questions</h1>
      <dl className="m-0 mt-10 border-b border-karaka/15">
        {QUESTIONS.map((item) => (
          <div key={item.question} className="border-t border-karaka/15 py-6">
            <dt className="font-heading text-[22px] leading-snug font-semibold">{item.question}</dt>
            <dd className="m-0 mt-2 max-w-[65ch] text-karaka-soft">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
