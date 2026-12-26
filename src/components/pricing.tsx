import { pricing } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { CheckIcon } from "@/components/marks";
import { Reveal } from "@/components/reveal";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="sh">
        <Reveal>
          <span className="lab">{pricing.kicker}</span>
        </Reveal>
        <Reveal delay={70}>
          <h2 id="pricing-title">
            {pricing.title} <span className="g">{pricing.titleRest}</span>
          </h2>
        </Reveal>
      </div>
      <div className="prices">
        {pricing.plans.map((plan, index) => (
          <Reveal key={plan.id} className={`price${plan.featured ? " pop" : ""}`} delay={index * 80}>
            {plan.badge ? <span className="pop-badge">{plan.badge}</span> : <span className="pop-badge spacer" aria-hidden="true" />}
            <h3>{plan.name}</h3>
            {plan.price ? (
              <p className="amt">
                {plan.price}
                <span>{plan.cadence}</span>
              </p>
            ) : (
              <p className="amt custom">
                Custom
                <span>Scoped with the team</span>
              </p>
            )}
            <p className="lead">{plan.lead}</p>
            <ul>
              {plan.items.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <BookLink from="pricing" className={`btn lg cta${plan.featured ? " pri" : " sec"}`}>{plan.cta}</BookLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
