"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { posts, postsBoard, type Post } from "@/config/posts";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";
import "@/components/posts-row.css";

const SPEED = 34; // pixels per second
const format = (value: number) => value.toLocaleString("en-US");
const plural = (value: number, word: string) => `${format(value)} ${word}${value === 1 ? "" : "s"}`;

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

function Globe() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2c2.2 2 2.2 10 0 12M8 2c-2.2 2-2.2 10 0 12" />
    </svg>
  );
}
function Reaction({ kind }: { kind: "like" | "heart" | "idea" }) {
  return (
    <span className={`po-re ${kind}`}>
      <svg viewBox="0 0 16 16">
        <path
          fill="#fff"
          d={
            kind === "like"
              ? "M4.200 7.200h1.500l2-3.900c.8 0 1.400.6 1.400 1.400v1.900h2.500c.7 0 1.200.6 1.100 1.300l-.6 3.500c-.1.5-.5.9-1.100.9H4.200z"
              : kind === "heart"
                ? "M8 12.400 4.300 8.800a2.300 2.300 0 0 1 3.200-3.300l.5.5.5-.5a2.300 2.300 0 0 1 3.200 3.300z"
                : "M8 3.3a3.3 3.3 0 0 1 1.900 6v1H6.100v-1A3.300 3.300 0 0 1 8 3.300zM6.500 11h3v1.200h-3z"
          }
        />
      </svg>
    </span>
  );
}

function Card({ post, index, run, copy }: { post: Post; index: number; run: boolean; copy: boolean }) {
  const { author } = post;
  const tabIndex = copy ? -1 : undefined;
  return (
    <article className="po-item" aria-hidden={copy || undefined} style={{ "--i": index } as CSSProperties}>
      <h3 className="po-what">{post.format}</h3>
      <div className="po-card">
        {author ? (
          <div className="po-head">
            <a href={author.profile} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex}>
              <Image src={author.avatar} alt="" width={48} height={48} />
              <b>{author.name}</b>
            </a>
            <span className="po-bio">{author.headline}</span>
            <small>
              {post.date} · <Globe />
            </small>
            <i aria-hidden="true">•••</i>
          </div>
        ) : (
          <div className="po-head">
            <span className="po-bar" role="img" aria-label="Author hidden" />
            <i aria-hidden="true">•••</i>
          </div>
        )}
        <p className="po-text">
          {post.text}
          <span aria-hidden="true">…more</span>
        </p>
        <div className="po-img">
          <Image className="po-pic" src={post.image} alt="" fill sizes="380px" />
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
        <div className="po-foot">
          <span className="po-icons" aria-hidden="true">
            <Reaction kind="like" />
            <Reaction kind="heart" />
            <Reaction kind="idea" />
          </span>
          <span>
            <Count value={post.reactions} run={run} />
            <span className="sr-only"> reactions</span>
          </span>
          <span className="po-talk">
            {plural(post.comments, "comment")}
            {post.reposts ? ` • ${plural(post.reposts, "repost")}` : null}
          </span>
        </div>
        {author && post.url ? (
          <a
            className="po-open"
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tabIndex}
            aria-label={`${post.format}: read ${author.name}'s post on LinkedIn`}
          />
        ) : null}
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
      <div className="sp-sh">
        <span className="lab">{postsBoard.kicker}</span>
        <h2 id="posts-title">{postsBoard.title}</h2>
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
    </section>
  );
}
