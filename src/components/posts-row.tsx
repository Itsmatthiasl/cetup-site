"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { posts, postsBoard, type Post } from "@/config/posts";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";
import "@/components/posts-row.css";

const SPEED = 34; // pixels per second
const format = (value: number) => value.toLocaleString("en-US");
const total = (key: "reactions" | "comments") => posts.reduce((sum, post) => sum + post[key], 0);

/** Renders the real number, then counts up to it once `run` turns true. */
function Count({ value, run }: { value: number; run: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [current, setCurrent] = useState(value);
  useEffect(() => {
    if (!run || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1600));
      setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, reduced, value]);
  return <>{format(reduced ? value : current)}</>;
}

function Thumb() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M6 9h2.2l2.3-5.2c1 0 1.8.8 1.8 1.8V8h3.2c1 0 1.7.9 1.5 1.8l-.9 5c-.1.7-.7 1.2-1.5 1.2H6zM6 9H3.2v7H6" />
    </svg>
  );
}
function Bubble() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4.5 4h11A1.5 1.5 0 0 1 17 5.500v7a1.500 1.500 0 0 1-1.500 1.500H8l-3.500 3v-3A1.500 1.500 0 0 1 3 12.500v-7A1.500 1.500 0 0 1 4.500 4zM7 9h.01M10 9h.01M13 9h.01" />
    </svg>
  );
}
function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11l6-6M6 5h5v5" />
    </svg>
  );
}
function Reaction({ kind }: { kind: "like" | "heart" }) {
  return (
    <span className={`po-re ${kind}`}>
      <svg viewBox="0 0 16 16">
        <path
          fill="#fff"
          d={
            kind === "like"
              ? "M4.200 7.200h1.500l2-3.900c.8 0 1.400.6 1.400 1.400v1.900h2.500c.7 0 1.200.6 1.100 1.300l-.6 3.500c-.1.5-.5.9-1.100.9H4.200z"
              : "M8 12.400 4.300 8.800a2.300 2.300 0 0 1 3.200-3.300l.5.5.5-.5a2.300 2.300 0 0 1 3.200 3.300z"
          }
        />
      </svg>
    </span>
  );
}

function Card({ post, index, run, copy }: { post: Post; index: number; run: boolean; copy: boolean }) {
  return (
    <article className="po-card" aria-hidden={copy || undefined} style={{ "--i": index } as CSSProperties}>
      <div className="po-head">
        <a href={post.author.profile} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined}>
          <Image src={post.author.avatar} alt="" width={36} height={36} />
          <b>{post.author.name}</b>
        </a>
        <small>{post.date}</small>
      </div>
      <a
        className="po-open"
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={copy ? -1 : undefined}
        aria-label={`${post.what}: read ${post.author.name}'s post on LinkedIn`}
      />
      <div className="po-body">
        <div className="po-img">
          <Image className="po-pic" src={post.image} alt="" fill sizes="340px" />
          {post.impressions ? (
            <span className="po-imp">
              <Count value={post.impressions} run={run} /> impressions
            </span>
          ) : null}
          <span className="po-float" aria-hidden="true">
            <Reaction kind="like" />
            <Reaction kind="heart" />
            <Reaction kind="like" />
          </span>
        </div>
        <h3 className="po-what">{post.what}</h3>
        <div className="po-post" aria-hidden="true">
          <p>
            {post.text}
            <span> …more</span>
          </p>
          <span className="po-view">
            View on LinkedIn
            <Arrow />
          </span>
        </div>
      </div>
      <div className="po-foot">
        <div>
          <strong>
            <Count value={post.reactions} run={run} />
          </strong>
          <span>
            <Thumb /> reactions
          </span>
        </div>
        <div>
          <strong>
            <Count value={post.comments} run={run} />
          </strong>
          <span>
            <Bubble /> comments
          </span>
        </div>
        <span className="po-go" aria-hidden="true">
          <Arrow />
        </span>
      </div>
    </article>
  );
}

export function PostsRow() {
  const reduced = usePrefersReducedMotion();
  const { ref, shown } = useRevealed<HTMLElement>(0.2);
  const track = useRef<HTMLDivElement>(null);

  // Slides on its own, stops under a mouse, finger or keyboard focus, and can always be swiped.
  useEffect(() => {
    const el = track.current;
    if (!el || !shown || reduced) return;
    let frame = 0;
    let last = performance.now();
    let position = el.scrollLeft;
    let hovered = false;
    let touchedAt = -Infinity;
    const touch = () => (touchedAt = performance.now());
    const enter = (event: PointerEvent) => (hovered = event.pointerType === "mouse");
    const leave = () => (hovered = false);
    const tick = (now: number) => {
      const step = Math.min(now - last, 50) / 1000;
      last = now;
      const loop = el.scrollWidth / 2;
      const still = hovered || now - touchedAt < 2500 || el.matches(":focus-visible, :has(:focus-visible)");
      if (still) {
        position = el.scrollLeft;
      } else {
        position += SPEED * step;
        if (position >= loop) position -= loop;
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("touchmove", touch, { passive: true });
    el.addEventListener("touchend", touch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("touchmove", touch);
      el.removeEventListener("touchend", touch);
    };
  }, [shown, reduced]);

  return (
    <section className="sp-sec" ref={ref} aria-labelledby="posts-title">
      <div className="sp-sh po-sh">
        <div>
          <span className="lab">{postsBoard.kicker}</span>
          <h2 id="posts-title">
            {postsBoard.title} <span className="g">{postsBoard.titleRest}</span>
          </h2>
        </div>
        <dl className="po-totals">
          <div>
            <dd>
              <Count value={total("reactions")} run={shown} />
            </dd>
            <dt>reactions</dt>
          </div>
          <div>
            <dd>
              <Count value={total("comments")} run={shown} />
            </dd>
            <dt>comments</dt>
          </div>
        </dl>
      </div>
      <div className="po-band">
        <div className={`po-track${shown ? " on" : ""}`} ref={track} tabIndex={0} role="region" aria-label="LinkedIn post results">
          {[false, true].map((copy) =>
            copy && reduced
              ? null
              : posts.map((post, index) => (
                  <Card key={`${post.image}-${copy}`} post={post} index={index} run={shown} copy={copy} />
                )),
          )}
        </div>
      </div>
      <p className="po-note">{postsBoard.note}</p>
    </section>
  );
}
