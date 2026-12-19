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
