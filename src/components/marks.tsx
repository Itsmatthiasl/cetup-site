import Image from "next/image";
import type { ResultMark } from "@/config/site";

export function CompanyMark({ mark }: { mark: ResultMark }) {
  if (mark === "tedua") return <span className="tedua">TE DUA</span>;
  if (mark === "creme") {
    return (
      <span className="brand">
        <Image src="/images/creme.svg" alt="" width={22} height={22} />
        Creme Digital
      </span>
    );
  }
  if (mark === "uk") {
    return (
      <Image
        className="uk-logo"
        src="/images/uk-job-institute.png"
        alt="The UK Job Institute"
        width={686}
        height={128}
      />
    );
  }
  return (
    <span className="brand">
      <Image className="optins-mark" src="/images/optins.svg" alt="" width={22} height={22} />
      optins.com
    </span>
  );
}

export function Channel({ kind, label }: { kind: "li" | "x"; label?: string }) {
  return (
    <span className="ch">
      <i className={kind}>{kind === "li" ? "in" : "X"}</i>
      {label}
    </span>
  );
}

export function PlayIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
      <path d="M5 3v12l10-6z" fill="#111" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Plan title. Shows the word "LinkedIn" as the LinkedIn logo. */
export function PlanName({ name }: { name: string }) {
  const [before, after] = name.split("LinkedIn");
  if (after === undefined) return <>{name}</>;
  return (
    <>
      <span className="sr-name">{name}</span>
      <span aria-hidden="true">
        {before}
        <span className="li-word">
          Linked
          <svg viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" fill="#fff" />
            <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </span>
        {after}
      </span>
    </>
  );
}
