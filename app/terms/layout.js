export const metadata = {
  title: "Terms of Service & Responsible Disclosure",
  description:
    "Terms of service, authorized testing boundaries, and responsible vulnerability disclosure policy for Aegis Wing.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | Aegis Wing",
    description:
      "Authorized testing boundaries, confidentiality, and responsible disclosure policy for Aegis Wing.",
    url: "/terms",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function TermsLayout({ children }) {
  return children;
}
