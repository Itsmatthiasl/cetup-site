"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { finalCta, placeholders } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { bookingQuestions, useBooking } from "@/components/booking-modal";
import { Reveal } from "@/components/reveal";
import { usePrefersReducedMotion } from "@/lib/motion";

const previewQuestions = [bookingQuestions[0], bookingQuestions[1]];

const beats = [
  { step: 0, cursor: -1, picked: -1, ms: 1000 },
  { step: 0, cursor: 0, picked: -1, ms: 1200 },
  { step: 0, cursor: 0, picked: 0, ms: 900 },
  { step: 1, cursor: -1, picked: -1, ms: 1000 },
  { step: 1, cursor: 0, picked: -1, ms: 1300 },
  { step: 1, cursor: 0, picked: 0, ms: 1500 },
] as const;

export function FinalCta() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");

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
            <BookLink from="final_cta" className="btn pri lg">Book a call</BookLink>
          </div>
        </Reveal>
      </div>
      <Reveal className="book" delay={120}>
        <BookingPreview photo={photo} remote={remote} />
      </Reveal>
    </section>
  );
}

function BookingPreview({ photo, remote }: { photo: string; remote: boolean }) {
  const openBooking = useBooking();
  const reduced = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);
  const [step, setStep] = useState(0);
  const [cursor, setCursor] = useState(-1);
  const [picked, setPicked] = useState(-1);
  const [cursorY, setCursorY] = useState(0);
  const optionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = document.getElementById("booking-preview");
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSeen(true);
        else setSeen(false);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !seen) return;
    let index = 0;
    let timer = 0;
    const play = () => {
      const beat = beats[index % beats.length];
      setStep(beat.step);
      setCursor(beat.cursor);
      setPicked(beat.picked);
      index += 1;
      timer = window.setTimeout(play, beat.ms);
    };
    timer = window.setTimeout(play, 500);
    return () => window.clearTimeout(timer);
  }, [reduced, seen]);

  useEffect(() => {
    if (reduced || cursor < 0) return;
    const frame = requestAnimationFrame(() => {
      const option = optionsRef.current?.querySelectorAll<HTMLElement>(".opt")[cursor];
      if (!option) return;
      setCursorY(option.offsetTop + (option.offsetHeight - 16) / 2);
    });
    return () => cancelAnimationFrame(frame);
  }, [cursor, step, reduced]);

  const question = previewQuestions[reduced ? 0 : step];
  const showCursor = !reduced && cursor >= 0;

  return (
    <button type="button" className="win bk bk-preview" id="booking-preview" onClick={() => openBooking("booking_preview")}>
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
      </div>
      <div className="bk-live" aria-hidden="true">
        <div className="bk-head">
          <span className="bk-eye">LET’S START WITH YOU</span>
          <span className="bk-count">{(reduced ? 0 : step) + 1} / 4</span>
        </div>
        <div className="bk-bar">
          <span style={{ width: `${(((reduced ? 0 : step) + 1) / 4) * 100}%` }} />
        </div>
        <div className="bk-q" key={question.id}>
          {question.title}
        </div>
        <div className="bk-options" ref={optionsRef}>
          {question.options.map((option, index) => (
            <div
              key={option.id}
              className={`opt${showCursor && cursor === index ? " aim" : ""}${!reduced && picked === index ? " on" : ""}`}
            >
              <span className="key">{String.fromCharCode(65 + index)}</span>
              {option.label}
            </div>
          ))}
          {showCursor ? (
            <span className="bk-cursor" style={{ transform: `translateY(${cursorY}px)` }} />
          ) : null}
        </div>
      </div>
      <span className={`btn pri lg bk-start${reduced ? " still" : ""}`}>Start booking →</span>
    </button>
  );
}
