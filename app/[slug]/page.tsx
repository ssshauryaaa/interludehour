import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, PAGES } from "@/lib/legal";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  Object.keys(PAGES).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = PAGES[(await params).slug];
  return { title: page ? `${page.title} | ${BUSINESS.brand}` : BUSINESS.brand };
}

export default async function LegalPage({ params }: Props) {
  const page = PAGES[(await params).slug];
  if (!page) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16 text-[#f4ebdc]">
      <Link href="/" className="inline-block min-h-11 text-[#bba8d8] underline">
        ← Back to home
      </Link>
      <h1 className="pt-4 text-4xl font-extrabold md:text-5xl">{page.title}</h1>
      <p className="pt-2 text-sm opacity-70">Last updated: {BUSINESS.updated}</p>

      {page.sections.map(([heading, paragraphs]) => (
        <section key={heading} className="border-b border-white/15 py-6">
          <h2 className="!text-xl font-bold text-[#bba8d8]">{heading}</h2>
          {paragraphs.map((text) => (
            <p key={text} className="pt-3 leading-relaxed break-words">
              {text}
            </p>
          ))}
        </section>
      ))}

      <nav
        aria-label="Policies"
        className="flex flex-wrap gap-x-5 gap-y-2 pt-8 text-sm"
      >
        {Object.entries(PAGES).map(([slug, p]) => (
          <Link key={slug} href={`/${slug}`} className="py-2 underline">
            {p.title}
          </Link>
        ))}
      </nav>
    </main>
  );
}
