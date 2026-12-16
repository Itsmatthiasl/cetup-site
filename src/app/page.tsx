import { PresaleBody } from "@/components/presale-body";
import { FinalCta } from "@/components/final-cta";

export default function Page() {
  return (
    <main>
      <div className="frame">
        <PresaleBody />
        <FinalCta />
      </div>
    </main>
  );
}
