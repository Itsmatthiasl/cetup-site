import { Hero } from "@/components/hero";
import { LogoRow } from "@/components/logo-row";
import { System } from "@/components/system";
import { HowItWorks } from "@/components/how-it-works";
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
        <System />
      </div>
      <HowItWorks />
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
