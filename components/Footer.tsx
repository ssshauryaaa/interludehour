import Link from "next/link";
import { FOOTER_CONTENT } from "@/lib/content";
import { PAGES } from "@/lib/legal";
import { ActionLink } from "./ActionLink";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer>
      <div className="cols">
        <div>
          <strong>{FOOTER_CONTENT.brand}</strong>
          <p>{FOOTER_CONTENT.tagline}</p>
          <p>
            {FOOTER_CONTENT.subline1}
            <br />
            {FOOTER_CONTENT.subline2}
          </p>
        </div>
        <div>
          <b>{FOOTER_CONTENT.exploreTitle}</b>
          {FOOTER_CONTENT.exploreLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <div>
          <b>{FOOTER_CONTENT.workTitle}</b>
          {FOOTER_CONTENT.workLinks.map((link) => (
            <ActionLink key={link.label} formKey={link.form}>
              {link.label}
            </ActionLink>
          ))}
        </div>
        <div>
          <b>Policies</b>
          {Object.entries(PAGES).map(([slug, page]) => (
            <Link key={slug} href={`/${slug}`}>
              {page.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="big" aria-hidden="true">
        {FOOTER_CONTENT.bigText}
      </div>
      <div className="end">
        <span>
          © <CurrentYear /> {FOOTER_CONTENT.brand}
        </span>
        <a href="#top">{FOOTER_CONTENT.backToTop}</a>
      </div>
    </footer>
  );
}
