import { SiteInteractiveProvider } from "@/components/SiteInteractiveProvider";
import { Navbar } from "@/components/Navbar";
import { ArchHero } from "@/components/ArchHero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { PlansTeaser } from "@/components/PlansTeaser";
import { Timeline } from "@/components/Timeline";
import { Founders } from "@/components/Founders";
import { Intern } from "@/components/Intern";
import { Cta } from "@/components/Cta";
import { Signup } from "@/components/Signup";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <SiteInteractiveProvider>
      <div id="top" />
      <Navbar />
      <ArchHero />
      <Marquee />
      <About />
      <PlansTeaser />
      <Timeline />
      <Founders />
      <Intern />
      <Cta />
      <Signup />
      <Footer />
    </SiteInteractiveProvider>
  );
}
