"use client";

import { useState } from "react";
import Image from "next/image";
import { finalCta, placeholders } from "@/config/site";
import { bookingIsExternal } from "@/lib/booking";
import { BookLink } from "@/components/book-link";
import { Reveal } from "@/components/reveal";

export function FinalCta() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");
  const external = bookingIsExternal();
  const [slot, setSlot] = useState<string>(finalCta.defaultSlot);

  const choose = (time: string) => {
    setSlot(time);
    if (external) window.open(placeholders.bookingUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="final" id="book" aria-labelledby="book-title">
      <div className="final-copy">
        <Reveal>
          <span className="lab">{finalCta.kicker}</span>
        </Reveal>
        <Reveal delay={70}>
          <h2 id="book-title">
            {finalCta.title} <span className="g">{finalCta.titleRest}</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p>{finalCta.body}</p>
        </Reveal>
        <Reveal delay={160}>
          <div className="ctas">
            <BookLink className="btn pri lg">Book a call</BookLink>
            <a className="btn sec lg" href="#vsl">
              Watch the video
            </a>
          </div>
        </Reveal>
      </div>
      <Reveal className="book" delay={120}>
        <div className="win bk">
          <div className="hd">
            {photo ? (
              remote ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" width={72} height={72} />
              ) : (
                <Image src={photo} alt="" width={72} height={72} />
              )
            ) : (
              <span className="avatar-fallback" aria-hidden="true">
                M
              </span>
            )}
            <div>
              <b>{finalCta.callTitle}</b>
              <span>{finalCta.callMeta}</span>
            </div>
            <span className="ex">Example</span>
          </div>
          <div className="days" aria-hidden="true">
            {finalCta.days.map((day) => (
              <div key={day.label} className={"on" in day && day.on ? "on" : undefined}>
                {day.label}
                <b>{day.date}</b>
              </div>
            ))}
          </div>
          <div className="slots" role="group" aria-label="Example times">
            {finalCta.slots.map((time) => (
              <button key={time} type="button" className={slot === time ? "on" : undefined} onClick={() => choose(time)}>
                {time}
              </button>
            ))}
          </div>
          <p className="book-note">
            {external
              ? "Example times, for layout. Book a call opens the live calendar."
              : "Example times. Paste a Calendly or Cal.com link into bookingUrl in src/config/site.ts."}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
