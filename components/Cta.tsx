import { CTA_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

export function Cta() {
  return (
    <div id="cta">
      <div className="rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <h2>
        {CTA_CONTENT.headingPrefix} <em>{CTA_CONTENT.headingEmphasis}</em>
      </h2>
      <p>{CTA_CONTENT.subtitle}</p>
      <ActionLink formKey={CTA_CONTENT.primaryCta.form} className="btn">
        {CTA_CONTENT.primaryCta.label}
      </ActionLink>
      <ActionLink formKey={CTA_CONTENT.secondaryCta.form} className="btn alt">
        {CTA_CONTENT.secondaryCta.label}
      </ActionLink>
    </div>
  );
}
