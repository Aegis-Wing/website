import ServiceDetailTemplate from "../../components/ServiceDetailTemplate";

export const metadata = {
  title: "API & Microservices Security Testing",
  description:
    "Manual REST, GraphQL, and gRPC API penetration testing guided by OWASP API Security Top 10, WSTG, and ASVS.",
  alternates: { canonical: "/services/api-security" },
  openGraph: {
    title: "API Security Testing | Aegis Wing",
    description:
      "Manual REST, GraphQL, and gRPC penetration testing focused on authorization, token security, and business logic.",
    url: "/services/api-security",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function ApiSecurityPage() {
  return (
    <ServiceDetailTemplate
      slug="api-security"
      serviceCode="api_vapt"
      eyebrow="OFFENSIVE SECURITY · API & MICROSERVICES"
      titleLead="API & Microservices"
      titleAccent="Security Testing."
      accentClass="text-cobalt-lime"
      icon="⚡"
      iconVariant="lime"
      subtitle="Hybrid VA/PT across REST, GraphQL, and internal backend APIs combining automated discovery with hands-on manual exploitation to catch broken object authorization, token misuse, mass assignment, and data exposure."
      standards={["OWASP API Top 10", "OWASP WSTG", "OWASP ASVS", "CVSS & CWE"]}
      testAreas={[
        "Broken Object Level Authorization (BOLA) and cross-tenant data leakage",
        "JWT, OAuth 2.0, API key handling, token expiration, and scope enforcement",
        "Mass assignment, excessive data exposure, and hidden endpoint discovery",
        "GraphQL introspection, query depth abuse, batching, and rate-limit resilience",
        "Input validation, SSRF, injection paths, and webhook signature verification",
      ]}
      deliverables={[
        "Request/response proof-of-concept evidence for every verified vulnerability",
        "Prioritized risk ranking combining CVSS severity with real exploitability",
        "Clear engineering fixes and authorization pattern recommendations",
        "Closure verification retest where included in the engagement scope",
      ]}
    />
  );
}
