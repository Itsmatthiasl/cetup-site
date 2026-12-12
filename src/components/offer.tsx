import { youItems } from "@/config/site";
import { CheckIcon } from "@/components/marks";
import { Reveal } from "@/components/reveal";

export function Offer() {
  return (
    <section className="split" aria-label="What you get">
      <Reveal className="split-col">
        <span className="mono">You</span>
        <h3>
          45 minutes every two weeks.
          <br />
          Then your sales calls.
        </h3>
        <p>
          Share your stories in one conversation every two weeks. Review the work at the beginning, then hand it off and take the booked calls.
        </p>
      </Reveal>
      <Reveal className="split-col" delay={80}>
        <span className="mono">Us</span>
        <h3>Everything else.</h3>
        <ul>
          {youItems.map((item) => (
            <li key={item}>
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
