import Image from "next/image";
import { founder, placeholders } from "@/config/site";
import { Reveal } from "@/components/reveal";

export function Founder() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");
  return (
    <section className="fd" id="founder" aria-labelledby="founder-title">
      <Reveal className="founder-photo">
        {photo ? (
          remote ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={founder.name} width={724} height={1086} />
          ) : (
            <Image src={photo} alt={founder.name} width={724} height={1086} />
          )
        ) : (
          <div className="photo-slot">
            <div>
              <span className="mono">Placeholder</span>
              <strong>Founder photo</strong>
              <span>Set founderPhoto in src/config/site.ts</span>
            </div>
          </div>
        )}
      </Reveal>
      <div className="founder-copy">
        <Reveal>
          <h2 id="founder-title" className="lab">
            {founder.kicker}
          </h2>
        </Reveal>
        {founder.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph} delay={80 + index * 60}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
