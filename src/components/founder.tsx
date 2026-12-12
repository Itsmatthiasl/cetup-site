import Image from "next/image";
import { founder, placeholders } from "@/config/site";
import { Reveal } from "@/components/reveal";

export function Founder() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");
  return (
    <section className="fd" aria-labelledby="founder-title">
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
          <span className="lab">{founder.kicker}</span>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="founder-title">
            {founder.title} <span className="g">{founder.titleRest}</span>
          </h2>
        </Reveal>
        {founder.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph} delay={120 + index * 60}>
            <p>{index === 0 ? emphasize(paragraph, founder.emphasis) : paragraph}</p>
          </Reveal>
        ))}
        <Reveal delay={240}>
          <div className="kv">
            {founder.stats.map((stat) => (
              <div key={stat.value}>
                <b>{stat.value}</b>
                {stat.label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function emphasize(text: string, phrase: string) {
  const index = text.indexOf(phrase);
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <b>{phrase}</b>
      {text.slice(index + phrase.length)}
    </>
  );
}
