import Link from "next/link";
import { BookLink } from "@/components/book-link";

export default function NotFound() {
  return (
    <main className="frame">
      <section className="final-copy">
        <span className="lab">404</span>
        <h1 className="hero" style={{ padding: 0, textAlign: "left" }}>
          <span style={{ fontSize: "clamp(40px, 5vw, 64px)", letterSpacing: "-0.035em", fontWeight: 600, display: "block" }}>
            This page isn’t on the pipeline.
          </span>
        </h1>
        <p className="sub" style={{ marginLeft: 0 }}>
          The link doesn’t go anywhere. The work still starts with one conversation.
        </p>
        <div className="ctas" style={{ justifyContent: "flex-start" }}>
          <Link className="btn pri lg" href="/">
            Back home
          </Link>
          <BookLink className="btn sec lg">Book a call</BookLink>
        </div>
      </section>
    </main>
  );
}
