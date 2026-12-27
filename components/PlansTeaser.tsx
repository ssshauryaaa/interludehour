import Link from "next/link";
import { PLANS_CONTENT, PLANS_TEASER_CONTENT } from "@/lib/content";

export function PlansTeaser() {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-4 py-20 md:px-5 md:py-28">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#bba8d840] bg-gradient-to-b from-[#181e3d] via-[#121730] to-[#0b1024] p-7 shadow-[0_30px_80px_#0007,0_0_50px_#9d7bff22] md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#9d7bff]/20 blur-3xl"
        />

        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--lav)] uppercase">
              Monthly plans
            </p>
            <h2 className="mt-2">
              {PLANS_TEASER_CONTENT.headingPrefix}
              <em>{PLANS_TEASER_CONTENT.headingEmphasis}</em>
            </h2>
            <p className="mt-3 max-w-[46ch] opacity-85">
              {PLANS_TEASER_CONTENT.description}
            </p>
          </div>
          <Link href={PLANS_TEASER_CONTENT.ctaHref} className="btn shrink-0 !mt-0">
            {PLANS_TEASER_CONTENT.ctaLabel}
          </Link>
        </div>

        <div className="relative mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3">
          {PLANS_CONTENT.plans.map((plan, idx) => (
            <Link
              key={plan.name}
              href={PLANS_TEASER_CONTENT.ctaHref}
              className={`group relative overflow-hidden rounded-t-[2.25rem] rounded-b-2xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[var(--lav)] hover:shadow-[0_14px_36px_#9d7bff33] ${
                idx === 1
                  ? "border-[var(--lav)]/60 bg-[#1a2042]"
                  : "border-white/15 bg-[#10152d]/80"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-extrabold text-[var(--ink)]">
                  {plan.name}
                </h3>
                <span className="text-lg font-bold text-[var(--lav)]">
                  {plan.price}
                </span>
              </div>

              <div className="mt-4 flex gap-3 text-sm text-[var(--ink)]/80">
                <span className="rounded-full border border-white/15 px-3 py-1">
                  {plan.posts} posts &amp; reels
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1">
                  {plan.stories}
                </span>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-[var(--ink)]/70">
                {plan.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="truncate">
                    {feature}
                  </li>
                ))}
                <li className="select-none opacity-45 blur-[2px]">
                  {plan.features[3] ?? plan.support}
                </li>
              </ul>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1024] via-[#0b1024]/75 to-transparent"
              />
              <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lav)] transition group-hover:translate-x-1">
                See full breakdown →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
