import { MARQUEE_TEXT } from "@/lib/content";

export function Marquee() {
  return (
    <div className="marq" aria-hidden="true">
      <div>{MARQUEE_TEXT}</div>
      <div>{MARQUEE_TEXT}</div>
    </div>
  );
}
