import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingRoot } from "@/components/booking-modal";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "Matthias Laroche" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.ogTitle,
    description: site.description,
    locale: site.locale,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `Cetup. ${site.ogTitle}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.ogTitle,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png", apple: "/apple-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0c",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Cetup",
  url: site.url,
  image: `${site.url}/og.png`,
  description: site.description,
  slogan: site.ogTitle,
  founder: { "@type": "Person", name: "Matthias Laroche" },
  areaServed: "Worldwide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${geist.variable} ${geistMono.variable}`}>
      <body id="top">
        <Script id="presale-theme" strategy="beforeInteractive">
          {`(function(){try{var path=location.pathname.replace(/\\/index\\.html$/,"").replace(/\\.html$/,"").replace(/\\/$/,"")||"/";if(path!=="/"&&path!=="/presale")return;var theme=localStorage.getItem("cetup-presale-theme");if(theme==="light"||theme==="dark")document.documentElement.setAttribute("data-theme",theme);}catch(e){}})();`}
        </Script>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <BookingRoot>
          <SiteHeader />
          <div id="content">{children}</div>
          <SiteFooter />
        </BookingRoot>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`[data-r]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
