"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { SiteInteractiveProvider } from "@/components/SiteInteractiveProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import ButtonWithIcon from "@/components/ui/button-witn-icon";

const CONTACT = {
    email: "interludehour@gmail.com",
    linkedin: "https://www.linkedin.com/company/interlude-hour/",
    asideText: "Want to see which plan fits your brand?",
    topics: ["Social media", "Reels", "Website", "Shoots"],
    teams: ["Creative", "Production", "Management"],
};

const FIELDS = [
    { name: "name", label: "Your name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "brand", label: "Brand or business (optional)", type: "text", autoComplete: "organization" },
];

// Hand-drawn condensed letters (100 x 300 box), so no font is needed
const C = "M50 0C78 0 100 22 100 50V142H60V46H40V254H60V158H100V250C100 278 78 300 50 300S0 278 0 250V50C0 22 22 0 50 0Z";
const T = "M0 0H100V46H72V300H28V46H0Z";
const LETTERS = [
    C,
    "M50 0C78 0 100 22 100 50V250C100 278 78 300 50 300S0 278 0 250V50C0 22 22 0 50 0ZM43 46V254H57V46Z",
    "M0 0H43L60 130V0H100V300H57L40 170V300H0Z",
    T,
    "M20 0H80L100 300H57L55 236H45L43 300H0ZM50 70L45 194H55Z",
    C,
    T,
];

const SPOTS = [
    "md:left-[3%] md:top-0 md:-rotate-12",
    "md:left-[30%] md:bottom-0 md:rotate-6",
    "md:left-[60%] md:top-0 md:-rotate-3",
    "md:right-[2%] md:bottom-0 md:-rotate-12",
];

const inputClass =
    "peer !m-0 block w-full resize-none !rounded-none !border-0 !border-b !border-white/50 !bg-transparent !px-0 !pt-7 !pb-3 !text-lg sm:!text-2xl !text-[#f4ebdc] !shadow-none !outline-none";
const labelClass =
    "pointer-events-none absolute left-0 top-7 text-lg sm:text-2xl text-[#bba8d8] transition-all duration-300 peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#bba8d8] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-sm";
// line that sweeps in under the focused field
const lineClass =
    "pointer-events-none absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#bba8d8] transition-transform duration-500 peer-focus:scale-x-100";
const revealClass =
    "transition duration-700 ease-out data-[hidden]:translate-y-16 data-[hidden]:opacity-0 motion-reduce:transition-none";

export default function ContactPage() {
    const [topic, setTopic] = useState(CONTACT.teams[0]);
    const [sent, setSent] = useState(false);
    const root = useRef<HTMLElement>(null);

    useEffect(() => {
        const el = root.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // scroll values are exposed as CSS variables, so React does not re-render
        let frame = 0;
        const update = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            el.style.setProperty("--y", String(window.scrollY));
            el.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });

        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                en.target.removeAttribute("data-hidden");
                io.unobserve(en.target);
            });
        });
        el.querySelectorAll("[data-reveal]").forEach((node) => {
            if (node.getBoundingClientRect().top < window.innerHeight) return;
            node.setAttribute("data-hidden", "");
            io.observe(node);
        });

        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
            io.disconnect();
        };
    }, []);

    // soft light that follows the cursor across the form panel
    const spotlight = (e: PointerEvent<HTMLFormElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    // touch screens have no hover, so a tap plays the same effect for a moment
    const tap = (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType === "mouse") return;
        const node = (e.target as Element).closest("[data-tap]");
        if (!node) return;
        node.setAttribute("data-press", "");
        window.setTimeout(() => node.removeAttribute("data-press"), 450);
    };

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("brand")}\n${d.get("email")}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <SiteInteractiveProvider>
            <div id="top" />
            <main ref={root} onPointerDown={tap} className="overflow-x-clip bg-[#10152d] text-[#f4ebdc]">
                <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-[#bba8d8]" style={{ transform: "scaleX(var(--p, 0))" }} />
                <Navbar />

                <header className="px-2 pt-20 md:px-4">
                    <h1 className="!m-0">
                        <span className="sr-only">Contact us</span>
                        <span aria-hidden="true" className="flex h-[62vw] max-h-[620px] md:h-[52vw] gap-[0.8vw] will-change-transform" style={{ transform: "translateY(calc(var(--y, 0) * 0.3px))" }}>
                            {LETTERS.map((d, i) => (
                                <span key={i} className="min-w-0 flex-1 transition duration-700 ease-out starting:translate-y-24 starting:opacity-0 motion-reduce:transition-none" style={{ transitionDelay: `${i * 70}ms` }}>
                                    <svg data-tap viewBox="0 0 100 300" preserveAspectRatio="none" className="h-full w-full origin-bottom fill-[#f4ebdc] transition duration-300 hover:scale-y-110 hover:fill-[#bba8d8] data-[press]:scale-y-110 data-[press]:fill-[#bba8d8] motion-reduce:transform-none">
                                        <path d={d} fillRule="evenodd" />
                                    </svg>
                                </span>
                            ))}
                        </span>
                    </h1>
                </header>

                <div className="relative z-10 px-2 md:px-4">
                    <form onSubmit={submit} onPointerMove={spotlight} className="group/panel relative !m-0 -mt-[16vw] ml-auto w-full !max-w-none overflow-hidden border border-white/30 bg-[#10152d] px-5 py-8 sm:px-8 md:w-[90%] md:px-12 md:py-10 lg:px-16 lg:-mt-52 lg:w-[76%]">
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100 group-active/panel:opacity-100" style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(187,168,216,0.16), transparent 70%)" }} />
                        <p className="relative !m-0 !mb-10 !text-left text-sm font-bold uppercase">Reach us</p>

                        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                            <div className="flex flex-col gap-5">
                                {FIELDS.map((f) => (
                                    <div key={f.name} className="relative">
                                        <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} required={f.name !== "brand"} placeholder=" " className={inputClass} />
                                        <label htmlFor={f.name} className={labelClass}>{f.label}</label>
                                        <span className={lineClass} />
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col gap-8">
                                <div className="relative">
                                    <textarea id="message" name="message" rows={5} required placeholder=" " className={inputClass} />
                                    <label htmlFor="message" className={labelClass}>Type your message here</label>
                                    <span className={lineClass} />
                                </div>

                                <fieldset className="!m-0 !border-0 !p-0">
                                    <legend className="mb-3 text-sm">What is it about?</legend>
                                    <div className="flex flex-wrap gap-2">
                                        {CONTACT.teams.map((t) => (
                                            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`min-h-11 cursor-pointer rounded-full border px-5 font-semibold transition duration-300 hover:-translate-y-1 active:scale-95 ${topic === t ? "border-[#f4ebdc] bg-[#f4ebdc] text-[#0b1024]" : "border-white/50 hover:border-white"}`}>
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </fieldset>

                                <ButtonWithIcon type="submit" data-tap className="w-full self-stretch bg-[#f4ebdc] text-[#10152d] hover:bg-[#f4ebdc] sm:w-fit sm:self-end">
                                    Send message
                                </ButtonWithIcon>
                                <p role="status" className="!m-0 min-h-6 text-sm">
                                    {sent && `Your email app should open. If not, write to ${CONTACT.email}.`}
                                </p>
                            </div>
                        </div>
                    </form>
                </div>

                <div data-reveal className={`flex flex-col items-start justify-between gap-8 px-4 py-12 md:flex-row md:py-20 md:items-center md:px-8 ${revealClass}`}>
                    <h2 className="!m-0 !max-w-2xl !text-left !text-4xl sm:!text-5xl font-extrabold uppercase leading-[0.95] !text-[#f4ebdc] md:!text-7xl">Do you have a <em className="text-[#bba8d8] not-italic">question?</em></h2>
                    <div className="w-full md:max-w-md">
                        {[
                            { note: CONTACT.asideText, label: "View plans", href: "/#plans" },
                            { note: "Want to learn with our team?", label: "Apply as intern", href: "https://forms.gle/ksE5cY5fU1Eg8Qm6A" },
                            { note: "Follow our work", label: "LinkedIn", href: CONTACT.linkedin },
                        ].map((l) => (
                            <a data-tap key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group relative block overflow-hidden border-t border-white/30 px-4 py-6 last:border-b">
                                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-[#bba8d8] transition-transform duration-500 group-hover:scale-x-100 group-data-[press]:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
                                <span className="relative flex items-center justify-between gap-4 transition-colors duration-300 group-hover:text-[#10152d] group-data-[press]:text-[#10152d] group-focus-visible:text-[#10152d]">
                                    <span>
                                        <span className="block text-base opacity-80">{l.note}</span>
                                        <span className="mt-1 block text-2xl font-extrabold uppercase sm:text-3xl">{l.label}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-3xl transition-transform duration-300 group-hover:translate-x-2">→</span>
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <div data-reveal className={`px-3 py-12 md:px-8 md:py-32 ${revealClass}`}>
                    <p className="text-center text-3xl font-extrabold md:text-5xl">Let’s start working together.</p>
                    <div className="relative mx-auto mt-8 flex max-w-6xl flex-col md:py-14">
                        <a data-tap href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`} className="block fill-[#f4ebdc] transition duration-500 hover:scale-105 hover:fill-[#bba8d8] data-[press]:scale-105 data-[press]:fill-[#bba8d8] motion-reduce:transform-none">
                            <svg aria-hidden="true" viewBox="0 0 1000 120" className="w-full">
                                <text x="0" y="82" textLength="1000" lengthAdjust="spacing" className="text-[78px] font-extrabold">{CONTACT.email}</text>
                            </svg>
                        </a>
                        <ul aria-label="What we help with" className="mt-10 flex flex-wrap justify-center gap-3 md:contents">
                            {CONTACT.topics.map((t, i) => (
                                <li data-tap key={t} className={`rounded-full border border-[#f4ebdc] bg-[#10152d] px-5 py-2 text-sm font-semibold transition duration-300 hover:rotate-0 hover:scale-125 hover:bg-[#bba8d8] hover:text-[#10152d] data-[press]:scale-125 data-[press]:rotate-6 data-[press]:bg-[#bba8d8] data-[press]:text-[#10152d] md:absolute ${SPOTS[i]}`}>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </main>
            <Footer />
        </SiteInteractiveProvider>
    );
}