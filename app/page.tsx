import { FixedLogo } from "@/components/layout/fixed-logo";
import { WhatsappButton } from "@/components/layout/whatsapp-button";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Hero } from "@/components/sections/hero";
import { Concept } from "@/components/sections/concept";
import { Differentials } from "@/components/sections/differentials";
import { Gallery } from "@/components/sections/gallery";
import { Typologies } from "@/components/sections/typologies";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <SmoothScroll />
      <FixedLogo />
      <WhatsappButton />

      <Hero />
      <Concept />
      <Differentials />
      <Gallery />
      <Typologies />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
