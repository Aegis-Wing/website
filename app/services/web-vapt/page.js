import ServiceDetailTemplate from "../../components/ServiceDetailTemplate";

export const metadata = {
  title: "Web Application Penetration Testing (VAPT)",
  description:
    "Manual web application VAPT informed by OWASP WSTG, ASVS, and Top 10. Identify business logic flaws, broken auth, injection, and access control risks.",
  alternates: { canonical: "/services/web-vapt" },
  openGraph: {
    title: "Web Application VAPT | Aegis Wing",
    description:
      "Manual web application penetration testing aligned with OWASP WSTG, ASVS, and Top 10.",
    url: "/services/web-vapt",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function WebVaptPage() {
  return (
    <ServiceDetailTemplate
      slug="web-vapt"
      serviceCode="web_vapt"
      eyebrow="OFFENSIVE SECURITY · WEB APPLICATIONS"
      titleLead="Web Application"
      titleAccent="Penetration Testing."
      accentClass="text-lime-cobalt"
      icon="🌐"
      iconVariant="cobalt"
      subtitle="Hybrid vulnerability assessment and manual penetration testing using Kali Linux, Burp Suite, and custom exploitation techniques for SaaS platforms, customer portals, and corporate web applications."
      standards={["OWASP WSTG", "OWASP ASVS", "OWASP Top 10", "CWE & CVSS"]}
      testAreas={[
        "Authentication, session management, MFA bypass, and password reset workflows",
        "Authorization boundaries, IDOR/BOLA, role escalation, and multi-tenant isolation",
        "Business logic flaws, workflow abuse, race conditions, and payment/state tampering",
        "Server-side risks including SQLi, SSRF, XXE, insecure deserialization, and template injection",
        "Client-side security covering XSS, CSRF, clickjacking, and security header posture",
      ]}
      deliverables={[
        "Structured executive summary plus deep-dive technical findings with reproducible PoCs",
        "CWE classification and CVSS severity scoring paired with business impact context",
        "Actionable, code-level remediation guidance tailored to your stack",
        "Patch retest verification where included in the agreed engagement scope",
      ]}
    />
  );
}
