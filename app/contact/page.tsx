"use client";

import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/Navbar";

// Placeholder content: replace with your real details (or move to lib/content)
const CONTACT = {
    email: "interludehour@gmail.com",
    eyebrow: "A question?",
    asideText: "Want to see which plan fits your brand?",
    topics: ["Social media", "Reels", "Website", "Shoots"],
};

const FIELDS = [
    { name: "name", label: "Your name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "brand", label: "Brand or business", type: "text", autoComplete: "organization" },
];

// spots for the floating tags around the big email
const SPOTS = [
    "md:left-[3%] md:top-0 md:-rotate-12",
    "md:left-[30%] md:bottom-0 md:rotate-6",
    "md:left-[60%] md:top-0 md:-rotate-3",
    "md:right-[2%] md:bottom-0 md:-rotate-12",
];

// "!" keeps global input styles from changing the height or padding
const inputClass =
    "peer !m-0 block !min-h-24 w-full resize-none !rounded-none !border-0 bg-transparent !px-5 !pt-11 !pb-4 !text-xl outline-none transition focus:bg-white/5 focus-visible:shadow-[inset_4px_0_0_#bba8d8] md:!px-10";
const labelClass =
    "pointer-events-none absolute top-4 left-5 text-sm font-semibold tracking-widest text-[#bba8d8] uppercase md:left-10";

export default function ContactPage() {
    const [topic, setTopic] = useState(CONTACT.topics[0]);
    const [sent, setSent] = useState(false);

    // No backend yet: opens the visitor's mail app with the message filled in
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("brand")}\n${d.get("email")}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <main className="overflow-x-clip bg-[#10152d] text-[#f4ebdc]">
            <Navbar />
            <header className="w-full px-2 pt-24 md:px-4 md:pt-28">
                <p className="!m-0 !max-w-none !text-left text-sm font-semibold tracking-widest text-[#bba8d8] uppercase">{CONTACT.eyebrow}</p>
                <h1 className="!m-0 !mt-3">
                    <span className="sr-only">Contact us</span>
                    {/* change max-w-5xl to resize the word */}
                    <svg aria-hidden="true" viewBox="0 0 1000 320" className="block w-full max-w-5xl fill-[#f4ebdc] transition duration-1000 starting:translate-y-10 starting:opacity-0 motion-reduce:transition-none">
                        <text x="0" y="310" textLength="1000" lengthAdjust="spacingAndGlyphs" className="text-[425px] font-extrabold">
                            CONTACT
                        </text>
                    </svg>
                </h1>
            </header>

            <div className="relative w-full px-2 pb-10 md:px-4 md:pb-16">
                <div className="relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
                    <div className="flex flex-col justify-between gap-10 px-3 py-10 md:px-4">
                        <h2 className="!m-0 !text-left !text-5xl leading-[0.95] font-extrabold !text-[#f4ebdc] uppercase lg:!text-4xl xl:!text-5xl 2xl:!text-6xl">
                            Do you have a <em className="text-[#bba8d8] not-italic">question?</em>
                        </h2>
                        <div className="flex aspect-square w-60 flex-col items-center justify-center gap-4 self-center rounded-full bg-[#bba8d8] p-8 text-center text-[#10152d] transition duration-500 hover:scale-105 hover:-rotate-6 motion-reduce:transform-none">
                            <p>{CONTACT.asideText}</p>
                            <a href="/#plans" className="flex min-h-11 items-center font-extrabold uppercase underline underline-offset-4">
                                View plans
                            </a>
                        </div>
                    </div>

                    <form onSubmit={submit} className="relative z-10 !m-0 -mt-[8vw] w-full min-w-0 !max-w-none self-start border border-white/30 bg-[#10152d] pt-6 md:pt-12 lg:-mt-28">
                        {FIELDS.map((f) => (
                            <div key={f.name} className="relative border-b border-white/20">
                                <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} required={f.name !== "brand"} className={inputClass} />
                                <label htmlFor={f.name} className={labelClass}>
                                    {f.label}
                                    {f.name === "brand" && " (optional)"}
                                </label>
                            </div>
                        ))}

                        <fieldset className="border-b border-white/20 px-5 py-6 md:px-10">
                            <legend className="sr-only">What is it about?</legend>
                            <p aria-hidden="true" className="mb-4 text-sm font-semibold tracking-widest text-[#bba8d8] uppercase">What is it about?</p>
                            <div className="flex flex-wrap gap-3">
                                {CONTACT.topics.map((t) => (
                                    <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`min-h-14 cursor-pointer rounded-full border px-7 text-base font-semibold transition ${topic === t ? "border-[#f4ebdc] bg-[#f4ebdc] text-[#0b1024]" : "border-white/25 hover:border-[#bba8d8]"}`}>
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <div className="relative border-b border-white/20">
                            <textarea id="message" name="message" rows={8} required className={inputClass} />
                            <label htmlFor="message" className={labelClass}>Message</label>
                        </div>

                        <div className="p-5 md:px-10 md:py-8">
                            <button type="submit" className="group flex min-h-20 w-full cursor-pointer items-center justify-between rounded-full border border-[#f4ebdc] px-10 text-xl font-extrabold uppercase transition hover:bg-[#f4ebdc] hover:text-[#0b1024]">
                                Send message
                                <span aria-hidden="true" className="transition group-hover:translate-x-2">→</span>
                            </button>
                            <p role="status" className="mt-3 min-h-6 text-sm opacity-80">
                                {sent && `Your email app should open. If not, write to ${CONTACT.email}.`}
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            {/* big email with floating tags */}
            <div className="w-full px-4 py-14 md:px-8 md:py-20">
                <p className="text-center text-3xl font-extrabold md:text-5xl">Let’s start working together.</p>
                <div className="relative mx-auto mt-8 flex max-w-6xl flex-col md:py-12">
                    <a href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`} className="block fill-[#f4ebdc] transition hover:fill-[#bba8d8]">
                        <svg aria-hidden="true" viewBox="0 0 1000 150" className="w-full">
                            <text x="0" y="112" textLength="1000" lengthAdjust="spacingAndGlyphs" className="text-[120px] font-extrabold">
                                {CONTACT.email}
                            </text>
                        </svg>
                    </a>
                    <ul aria-label="What we help with" className="mt-6 flex flex-wrap justify-center gap-2 md:contents">
                        {CONTACT.topics.map((t, i) => (
                            <li key={t} className={`rounded-full border border-[#f4ebdc] bg-[#10152d] px-5 py-2 text-sm font-semibold shadow-lg transition duration-300 hover:scale-110 hover:rotate-0 hover:bg-[#bba8d8] hover:text-[#10152d] md:absolute ${SPOTS[i % SPOTS.length]}`}>
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </main>
    );
}