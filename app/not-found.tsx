import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell max-w-[920px] py-[clamp(56px,10vw,112px)]">
      <h1 className="m-0 text-[clamp(48px,8vw,88px)] leading-none font-semibold tracking-[-0.02em]">Sold out</h1>
      <p className="m-0 mt-5 text-lg">This page doesn't exist, or it's gone like the last Gipfeli of the morning.</p>
      <p className="m-0 mt-8">
        <Link href="/" className="btn btn-copper">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
