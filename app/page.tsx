import { SiteInteractiveProvider } from "@/components/SiteInteractiveProvider";
import { Navbar } from "@/components/Navbar";
import { ArchHero } from "@/components/ArchHero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Timeline } from "@/components/Timeline";
import { Plans } from "@/components/Plans";
import { Founders } from "@/components/Founders";
import { Intern } from "@/components/Intern";
import { Cta } from "@/components/Cta";
import { Signup } from "@/components/Signup";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <SiteInteractiveProvider>
      <Navbar />
      <ArchHero />
      <Marquee />
      <About />
      <Timeline />
      <Plans />
      <Founders />
      <Intern />
      <Cta />
      <Signup />
      <Footer />
    </SiteInteractiveProvider>
  );
}
