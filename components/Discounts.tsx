"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ActionLink } from "./ActionLink";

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
            className={`transition duration-700 motion-reduce:transition-none ${shown ? "translate-x-0 rotate-0 opacity-100" : `opacity-0 motion-reduce:translate-x-0 motion-reduce:rotate-0 motion-reduce:opacity-100 ${delay % 2 ? "translate-x-16 rotate-3" : "-translate-x-16 -rotate-3"}`} ${className}`}
        >
            {children}
        </div>
    );
}

type Id = "commit" | "referral" | "founding" | "addon";

const notch = "absolute size-7 rounded-full bg-[#0b1024]";

function Ticket({ stub, label, name, picked, onPick, children, mint = false }: {
    mint?: boolean; stub: ReactNode; label: string; name: string; picked: boolean; onPick: () => void; children: ReactNode;
}) {
    return (
        <article className={`group relative flex flex-col overflow-hidden rounded-3xl bg-[#1a2045] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_#9d7bff55] motion-reduce:transition-none md:flex-row ${picked ? "shadow-[0_0_0_2px_#8fe3b0,0_0_36px_#8fe3b066]" : ""}`}>
            {/* coloured stub */}
            <div className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center text-[#0b1024] md:w-60 ${mint ? "from-[#d3f7e1] to-[#6fcf97]" : "from-[#e3d8f8] to-[#9c86cc]"}`}>
                <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[130%] motion-reduce:hidden" />
                <strong className="text-5xl font-extrabold">{stub}</strong>
                <span className="text-sm font-bold tracking-[0.3em] uppercase">{label}</span>
            </div>
            {/* perforation */}
            <div aria-hidden="true" className="relative border-t-2 border-dashed border-white/30 md:border-t-0 md:border-l-2">
                <span className={`${notch} -top-3.5 -left-3.5`} />
                <span className={`${notch} -top-3.5 -right-3.5 md:top-auto md:-bottom-3.5 md:-left-3.5 md:right-auto`} />
            </div>
            <div className="flex grow flex-col items-start gap-3 p-6 md:flex-row md:items-center md:justify-between md:gap-6">
                <div>
                    <h3 className="text-xl font-extrabold text-[#f4ebdc]">{name}</h3>
                    <div className="pt-1">{children}</div>
                </div>
                <button
                    type="button"
                    aria-pressed={picked}
                    onClick={onPick}
                    className={`min-h-12 w-full shrink-0 cursor-pointer rounded-full border-2 px-5 font-bold transition active:scale-90 md:w-36 ${picked ? "-rotate-3 border-[#8fe3b0] bg-[#8fe3b0] text-[#0b1024]" : "border-dashed border-[#bba8d8] hover:bg-white/10"}`}
                >
                    {picked ? "✓ Collected" : "Collect"}
                </button>
            </div>
        </article>
    );
}

export function Discounts() {
    const [months, setMonths] = useState<3 | 6>(3);
    const [upfront, setUpfront] = useState(false);
    const [picked, setPicked] = useState<Id[]>([]);

    const toggle = (id: Id) =>
        setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
    const percent = months === 3 ? "10%" : "15%";

    const chips: Record<Id, string> = {
        commit: `${percent} · ${months} months${upfront ? " + 5% upfront" : ""}`,
        referral: "₹1,000 referral",
        founding: "₹1,000 founding client",
        addon: "₹500 add-on perk",
    };
    const pill = (on: boolean) =>
        `min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold transition active:scale-95 ${on ? "border-[#bba8d8] bg-[#bba8d8] text-[#0b1024]" : "border-white/25"}`;
    const ticket = (id: Id) => ({ picked: picked.includes(id), onPick: () => toggle(id) });

    return (
        <section id="discounts" className="mx-auto w-full max-w-4xl overflow-x-clip px-4 py-14 md:py-24">
            <h2 className="text-center">Grab your passes</h2>
            <p className="mx-auto pt-3 text-center">Collect the discounts you’d like to ask about.</p>

            <div className="flex flex-col gap-5 pt-10">
                <Reveal>
                    <Ticket {...ticket("commit")} stub={<span key={percent} className="inline-block transition duration-500 starting:scale-50 starting:opacity-0">{percent}</span>} label="off" name="Commit longer">
                        <p>On a {months}-month retainer.</p>
                        <div className="flex flex-wrap gap-2 pt-3">
                            {([3, 6] as const).map((m) => (
                                <button key={m} type="button" aria-pressed={months === m} onClick={() => setMonths(m)} className={pill(months === m)}>
                                    {m} months
                                </button>
                            ))}
                            <button type="button" aria-pressed={upfront} onClick={() => setUpfront(!upfront)} className={pill(upfront)}>
                                {upfront ? "✓ " : "+ "}Pay upfront: <span className={upfront ? "" : "text-[#8fe3b0]"}>extra 5%</span>
                            </button>
                        </div>
                    </Ticket>
                </Reveal>
                <Reveal delay={151}>
                    <Ticket {...ticket("referral")} stub="₹1,000" label="each" name="Two-way referral">
                        <p>₹1,000 off for you and for the new client who signs up with your reference, after payment clears.</p>
                    </Ticket>
                </Reveal>
                <Reveal delay={100}>
                    <Ticket {...ticket("founding")} mint stub="₹1,000" label="off" name="Founding client">
                        <p>For our first 3 clients, in exchange for a testimonial.</p>
                    </Ticket>
                </Reveal>
                <Reveal delay={251}>
                    <Ticket {...ticket("addon")} stub="₹500" label="off" name="Add-on perk">
                        <p>On additional features and add-ons bundled with a social plan.</p>
                    </Ticket>
                </Reveal>
            </div>

            {/* collected passes */}
            <div aria-live="polite" className="mt-8 rounded-3xl border-2 border-dashed border-[#8fe3b0]/50 p-6 text-center">
                <p className="font-bold">
                    {picked.length ? `Your passes (${picked.length})` : "Your passes will appear here."}
                </p>
                {picked.length > 0 && (
                    <>
                        <ul className="flex flex-wrap justify-center gap-2 pt-4">
                            {picked.map((id) => (
                                <li key={id} className="rounded-full bg-[#8fe3b0] px-4 py-2 text-sm font-bold text-[#0b1024] transition duration-500 starting:-translate-y-4 starting:scale-50 starting:opacity-0">
                                    {chips[id]}
                                </li>
                            ))}
                        </ul>
                        <p className="pt-4 text-sm opacity-75">Mention these when you enquire. Ask us which ones can be combined.</p>
                        <div className="pt-4">
                            <ActionLink formKey="client" className="btn">Ask about my passes</ActionLink>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}