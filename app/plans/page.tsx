import type { Metadata } from "next";
import { SiteInteractiveProvider } from "@/components/SiteInteractiveProvider";
import { Navbar } from "@/components/Navbar";
import { Plans } from "@/components/Plans";
import { Discounts } from "@/components/Discounts";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Plans | Interlude Hour",
  description:
    "Compare Starter, Growth, and Signature monthly social media plans from Interlude Hour.",
};

export default function PlansPage() {
  return (
    <SiteInteractiveProvider>
      <div id="top" />
      <Navbar />
      <main className="pt-20">
        <Plans />
        <Discounts />
      </main>
      <Cta />
      <Footer />
    </SiteInteractiveProvider>
  );
}
