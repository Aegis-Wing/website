import JsonLd from "../components/JsonLd";
import { STANDARDS_FAQS } from "../lib/standards-data";

export const metadata = {
  title: "Security Standards & Methodologies",
  description:
    "Explore the security testing standards and secure development frameworks that inform our web, mobile, API, cloud configuration, and source code assessment services.",
  openGraph: {
    title: "Security Standards & Methodologies | Aegis Wing",
    description:
      "Explore the security testing standards and secure development frameworks that inform our web, mobile, API, cloud configuration, and source code assessment services.",
    url: "/standards",
    siteName: "Aegis Wing",
    type: "website",
  },
  alternates: {
    canonical: "/standards",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: STANDARDS_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function StandardsLayout({ children }) {
  return (
    <>
      <JsonLd data={faqSchema} />
      {children}
    </>
  );
}
