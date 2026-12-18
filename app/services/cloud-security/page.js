import ServiceDetailTemplate from "../../components/ServiceDetailTemplate";

export const metadata = {
  title: "Cloud & Infrastructure Security Audits",
  description:
    "Cloud configuration security assessments for AWS, Azure, and GCP informed by CIS Benchmarks, CSA Cloud Controls Matrix, and NIST SP 800-115.",
  alternates: { canonical: "/services/cloud-security" },
  openGraph: {
    title: "Cloud Configuration Security | Aegis Wing",
    description:
      "Hardening reviews for AWS, Azure, and GCP aligned with CIS Benchmarks and CSA CCM.",
    url: "/services/cloud-security",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function CloudSecurityPage() {
  return (
    <ServiceDetailTemplate
      slug="cloud-security"
      serviceCode="cloud_infra"
      eyebrow="OFFENSIVE SECURITY · CLOUD & INFRASTRUCTURE"
      titleLead="Cloud & Infrastructure"
      titleAccent="Security Audits."
      accentClass="text-cobalt"
      icon="☁"
      iconVariant="cobalt"
      subtitle="Structured configuration hardening reviews and technical infrastructure assessments across AWS, Azure, and GCP to eliminate overly permissive IAM roles, exposed storage, and network drift."
      standards={["CIS Benchmarks", "CSA CCM", "NIST SP 800-115", "CWE & CVSS"]}
      testAreas={[
        "IAM least-privilege policies, cross-account trust, MFA enforcement, and privilege paths",
        "Storage buckets, snapshots, databases, and public exposure verification",
        "VPC segmentation, security groups, ingress rules, and bastion/metadata protections",
        "Logging, audit trails, encryption-at-rest, KMS key management, and secrets hygiene",
        "Container, Kubernetes, and external perimeter network exposure where in scope",
      ]}
      deliverables={[
        "Cloud-provider-specific misconfiguration register referencing applicable CIS profiles",
        "Clear risk ranking based on blast radius, exploitability, and exposure",
        "Hardening snippets and policy remediation guidance for rapid engineering closure",
        "Verification review of remediated controls where included in scope",
      ]}
    />
  );
}
