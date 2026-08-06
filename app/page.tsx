import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { About3D } from "@/components/sections/about-3d";
import { Portfolio } from "@/components/sections/portfolio";
import { Partners } from "@/components/sections/partners";
import { Stats } from "@/components/sections/stats";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { ContactCTA } from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Services />
      <TechStack />
      <About3D />
      <Stats />
      <Portfolio limit={3} />
      <Partners compact />
      <Process />
      <Faq />
      <ContactCTA />
    </>
  );
}
