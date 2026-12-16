import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return (
    <main>
      <div className="frame" style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center", padding: "120px 24px" }}>
        <div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.03em", margin: 0 }}>Cetup</h1>
          <p style={{ color: "var(--tx2)", marginTop: 12 }}>Content and go-to-market. Handled in-house.</p>
        </div>
      </div>
    </main>
  );
}
