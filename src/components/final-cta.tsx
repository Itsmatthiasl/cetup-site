"use client";

import { useState } from "react";
import Image from "next/image";
import { finalCta, placeholders } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { useBooking } from "@/components/booking-modal";
import { Reveal } from "@/components/reveal";

export function FinalCta() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");
  const openBooking = useBooking();
  const [slot, setSlot] = useState<string>(finalCta.defaultSlot);

  const choose = (time: string) => {
    setSlot(time);
    openBooking();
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
            Example times, for layout. Book a call opens the live calendar.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
