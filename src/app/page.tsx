import { Hero } from "@/components/hero";
import { ClientFaces } from "@/components/client-faces";
import { QuoteMarquee } from "@/components/quote-marquee";
import { System } from "@/components/system";
import { PresaleBody, PresaleObjections } from "@/components/presale-body";
import { Faq } from "@/components/faq";
import { Founder } from "@/components/founder";
import { FinalCta } from "@/components/final-cta";

export default function Page() {
  return (
    <main>
      <div className="frame">
        <Hero />
        <div id="results">
          <ClientFaces />
          <QuoteMarquee />
        </div>
        <System />
        <PresaleBody />
        <Faq />
        <PresaleObjections />
        <Founder />
        <FinalCta />
      </div>
    </main>
  );
}
