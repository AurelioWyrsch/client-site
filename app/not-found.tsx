import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[920px] px-[clamp(16px,4vw,32px)] py-[clamp(56px,10vw,96px)]">
      <h1 className="m-0 font-display text-[clamp(44px,8vw,80px)] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
        Sold out
      </h1>
      <p className="m-0 mt-4 text-lg">This page doesn't exist, or it's gone like the last Gipfeli of the morning.</p>
      <p className="m-0 mt-6">
        <Link href="/" className="font-bold">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
