// import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { CallToAction } from "@/components/sections/call-to-action";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Timeline } from "@/components/sections/timeline";
import { ValueShowcase } from "@/components/sections/value-showcase";
import { WorkPreview } from "@/components/sections/work-preview";

export default function Home() {
  return (
    <main>
      <Hero />
      {/* <About /> */}
      <Capabilities />
      <WorkPreview />
      <HowItWorks />
      <ValueShowcase />
      <ServicesOverview />
      <Timeline />
      <CallToAction />
    </main>
  );
}
