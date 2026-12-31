import Script from "next/script";
import JsonLd from "./components/JsonLd";
import LiquidMagneticController from "./components/LiquidMagneticController";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aegiswing.com";
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aegis Wing | Offensive Security & Next-Gen Engineering",
    template: "%s | Aegis Wing",
  },
  description:
    "Built by the Next Gen. Driven by Reputation. Manual-precision VAPT for Web, API, Mobile, Cloud, and Source Code, backed by full-stack engineering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aegis Wing | Offensive Security & Next-Gen Engineering",
    description:
      "Manual-precision penetration testing for Web, API, Mobile, Cloud, and Source Code. Proof over promises. Zero shortcuts.",
    url: SITE_URL,
    siteName: "Aegis Wing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aegis Wing | Offensive Security & Next-Gen Engineering",
    description:
      "Manual-precision penetration testing for Web, API, Mobile, Cloud, and Source Code.",
  },
  icons: {
    icon: "/aegis-mark.png",
    apple: "/aegis-mark.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aegis Wing Security Solutions",
  url: SITE_URL,
  logo: `${SITE_URL}/aegis-logo.png`,
  email: "contact@aegiswing.com",
  telephone: "+91-88706-05474",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  description:
    "Next-generation offensive security and secure digital engineering practice delivering manual VAPT for web applications, APIs, mobile apps, cloud environments, and source code.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={organizationSchema} />
        <LiquidMagneticController />
        {PLAUSIBLE_DOMAIN && (
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        {/* Global Static Ambient Watermark - Unaffected by Scrolling */}
        <div className="static-ambient-watermark" aria-hidden="true">
          <img src="/aegis-logo.png" alt="" className="watermark-logo-image" />
        </div>
        <div className="site-content-layer">{children}</div>
      </body>
    </html>
  );
}
