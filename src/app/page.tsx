import { Hero } from "@/components/hero";
import { LogoRow } from "@/components/logo-row";
import { BookedBento } from "@/components/booked-bento";
import { ClientFaces } from "@/components/client-faces";
import { QuoteMarquee } from "@/components/quote-marquee";
import { System } from "@/components/system";
import { Proof } from "@/components/proof";
import { Pricing } from "@/components/pricing";
import { Founder } from "@/components/founder";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";

export default function Page() {
  return (
    <main>
      <div className="frame">
        <Hero />
        <LogoRow />
        <BookedBento />
        <ClientFaces />
        <QuoteMarquee />
        <System />
      </div>
      <div className="frame">
        <Proof />
        <Pricing />
        <Founder />
        <Faq />
        <FinalCta />
      </div>
    </main>
  );
}
