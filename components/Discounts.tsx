"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fades and lifts a card in the first time it scrolls into view
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShown(true);
                io.disconnect();
            }
        }, { threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition duration-700 motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"} ${className}`}
        >
            {children}
        </div>
    );
}

const card =
    "h-full rounded-t-[5rem] rounded-b-3xl border border-white/15 bg-gradient-to-br from-[#242b55] to-[#11162f] px-6 pt-12 pb-7 text-center transition duration-300 hover:-translate-y-2 hover:border-[#bba8d8] hover:shadow-[0_20px_50px_#9d7bff55] motion-reduce:transition-none";
const amount = "block text-5xl font-extrabold text-[#f4ebdc]";
const title = "block pb-3 text-sm font-semibold tracking-widest text-[#bba8d8] uppercase";

export function Discounts() {
    const [months, setMonths] = useState<3 | 6>(3);
    const [upfront, setUpfront] = useState(false);

    return (
        <section id="discounts" className="mx-auto w-full max-w-5xl px-4 py-14 md:py-24">
            <h2 className="text-center">Discounts</h2>
            <p className="mx-auto pt-3 text-center">Ways to pay less for your interlude.</p>

            {/* Longer commitment + pay upfront */}
            <Reveal className="pt-10">
                <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[#bba8d8]/40 bg-[#141936] px-4 py-6 text-center md:grid-cols-2 md:items-center md:p-10">
                    <div>
                        <span className={title}>Commit longer</span>
                        <div role="group" aria-label="Retainer length" className="mx-auto flex max-w-xs justify-center gap-3">
                            {([3, 6] as const).map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    aria-pressed={months === m}
                                    onClick={() => setMonths(m)}
                                    className={`min-h-12 flex-1 cursor-pointer rounded-full border px-3 whitespace-nowrap md:flex-none md:px-6 font-bold transition active:scale-95 ${months === m ? "border-[#f4ebdc] bg-[#f4ebdc] text-[#0b1024]" : "border-white/20 hover:border-[#bba8d8]"}`}
                                >
                                    {m} months
                                </button>
                            ))}
                        </div>
                        <div className="pt-5">
                            <button
                                type="button"
                                role="switch"
                                aria-checked={upfront}
                                onClick={() => setUpfront(!upfront)}
                                className="inline-flex min-h-11 cursor-pointer items-center gap-3"
                            >
                                <span className={`flex h-7 w-12 items-center rounded-full p-1 transition ${upfront ? "bg-[#bba8d8]" : "bg-white/20"}`}>
                                    <span className={`size-5 rounded-full bg-white transition ${upfront ? "translate-x-5" : ""}`} />
                                </span>
                                Pay upfront for the term
                            </button>
                        </div>
                    </div>

                    <div aria-live="polite">
                        <strong key={months} className="block text-6xl font-extrabold md:text-7xl text-[#f4ebdc] transition duration-500 starting:scale-75 starting:opacity-0">
                            {months === 3 ? "10%" : "15%"}
                        </strong>
                        <span className="block">off your {months}-month retainer</span>
                        <span
                            className={`mt-4 inline-block rounded-2xl px-4 text-sm md:text-base py-2 font-bold transition duration-500 ${upfront ? "bg-[#bba8d8] text-[#0b1024] shadow-[0_0_24px_#bba8d8]" : "border border-dashed border-white/25 opacity-60"}`}
                        >
                            {upfront ? "+ extra 5% off, paid in full" : "Pay in full for an extra 5% off"}
                        </span>
                    </div>
                </div>
            </Reveal>

            <div className="mx-auto grid max-w-sm grid-cols-1 gap-5 pt-6 md:max-w-none md:grid-cols-3 md:gap-6 md:pt-8">
                <Reveal>
                    <div className={card}>
                        <span className={title}>Two-way referral</span>
                        <strong className={amount}>₹1,000</strong>
                        <p className="pt-3">off for you when you bring in a new client, and ₹1,000 off for them when they sign up with your reference.</p>
                        <p className="pt-3 text-sm opacity-70">Applies after payment clears.</p>
                    </div>
                </Reveal>
                <Reveal delay={150}>
                    <div className={card}>
                        <span className={title}>Founding client</span>
                        <strong className={amount}>₹1,000</strong>
                        <p className="pt-3">off for our first 3 clients, in exchange for a testimonial.</p>
                        <div aria-hidden="true" className="flex justify-center gap-2 pt-4">
                            {[1, 2, 3].map((n) => (
                                <span key={n} className="grid h-12 w-9 place-items-center rounded-t-full border-2 border-[#bba8d8] font-bold">{n}</span>
                            ))}
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={300}>
                    <div className={card}>
                        <span className={title}>Add-on perk</span>
                        <strong className={amount}>₹500</strong>
                        <p className="pt-3">off additional features and add-ons when you bundle them with a social plan.</p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}