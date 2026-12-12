"use client";

import { useState } from "react";
import Image from "next/image";
import { placeholders, vsl } from "@/config/site";
import { resolveVsl } from "@/lib/vsl";
import { PlayIcon } from "@/components/marks";

type Mode = "poster" | "pending" | "play";

export function Vsl() {
  const photo = placeholders.founderPhoto.trim();
  const source = resolveVsl(placeholders.vslUrl);
  const [mode, setMode] = useState<Mode>("poster");
  const remote = photo.startsWith("http");

  const play = () => setMode(source.kind === "empty" ? "pending" : "play");

  return (
    <div className="vslwrap" id="vsl">
      <div className="win">
        <div className="wbar">
          <i />
          <i />
          <i />
          <span className="t">{vsl.bar}</span>
        </div>
        <div className="vid">
          {photo ? (
            remote ? (
              <>
                {/* Remote founder photos are swapped in via config and are not run through the image optimizer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="bg" src={photo} alt="" width={724} height={1086} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ph" src={photo} alt="" width={724} height={1086} />
              </>
            ) : (
              <>
                <Image className="bg" src={photo} alt="" width={724} height={1086} priority />
                <Image className="ph" src={photo} alt="" width={724} height={1086} priority />
              </>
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
          <div className="shade" />
          <div className="cap">
            <span className="mono">{vsl.kicker}</span>
            <h2>{vsl.title}</h2>
          </div>
          <div className="ctrl" />
          {mode === "poster" ? (
            <button type="button" className="vid-hit" onClick={play} aria-label={`${vsl.play}. ${vsl.title}`}>
              <span className="pb">
                <span>
                  <PlayIcon />
                </span>
                {vsl.play}
              </span>
            </button>
          ) : null}
          {mode === "pending" ? (
            <div className="vsl-pending" role="dialog" aria-labelledby="vsl-pending-title">
              <div>
                <span className="mono">{vsl.pendingKicker}</span>
                <strong id="vsl-pending-title">{vsl.pendingTitle}</strong>
                <p>{vsl.pendingBody}</p>
                <button type="button" onClick={() => setMode("poster")}>
                  {vsl.close}
                </button>
              </div>
            </div>
          ) : null}
          {mode === "play" && source.kind === "file" ? (
            <video src={source.src} controls autoPlay playsInline />
          ) : null}
          {mode === "play" && source.kind === "embed" ? (
            <iframe src={source.src} title={source.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          ) : null}
          {mode === "play" ? (
            <button type="button" className="vid-close" onClick={() => setMode("poster")}>
              {vsl.close}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
