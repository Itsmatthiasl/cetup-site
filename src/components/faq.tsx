"use client";

import { useState } from "react";
import { faqs } from "@/config/site";
import { Reveal } from "@/components/reveal";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <Reveal className="faq-intro">
        <span className="lab">FAQ</span>
        <h2 id="faq-title">
          A few things <span className="g">you might ask.</span>
        </h2>
      </Reveal>
      <Reveal delay={80}>
        {faqs.map((item, index) => {
          const on = open === index;
          const id = `faq-panel-${index}`;
          return (
            <div className={`qa${on ? " open" : ""}`} key={item.q}>
              <h3>
                <button
                  id={`faq-q-${index}`}
                  type="button"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setOpen(on ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <i aria-hidden="true">+</i>
                </button>
              </h3>
              <div className="a" id={id} role="region" aria-labelledby={`faq-q-${index}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
