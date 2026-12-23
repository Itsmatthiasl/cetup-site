import { Hero } from "@/components/hero";
import { ClientFaces } from "@/components/client-faces";
import { QuoteMarquee } from "@/components/quote-marquee";
import { PresaleBody } from "@/components/presale-body";
import { Faq } from "@/components/faq";
import { Founder } from "@/components/founder";
import { FinalCta } from "@/components/final-cta";

export default function Page() {
  return (
    <main>
      <div className="frame textured">
        <Hero />
        <div id="results">
          <ClientFaces />
          <QuoteMarquee />
        </div>
        <PresaleBody />
        <Faq />
        <Founder />
        <FinalCta />
      </div>
    </main>
  );
}
