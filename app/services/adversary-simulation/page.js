import ServiceDetailTemplate from "../../components/ServiceDetailTemplate";

export const metadata = {
  title: "Adversary Simulation & Red Teaming",
  description:
    "Objective-driven adversary simulation and red teaming under signed Rules of Engagement, aligned with NIST SP 800-115 and threat-informed attack scenarios.",
  alternates: { canonical: "/services/adversary-simulation" },
  openGraph: {
    title: "Adversary Simulation & Red Teaming | Aegis Wing",
    description:
      "Objective-driven offensive engagements testing perimeter resilience, lateral movement, and detection-response readiness.",
    url: "/services/adversary-simulation",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function AdversarySimulationPage() {
  return (
    <ServiceDetailTemplate
      slug="adversary-simulation"
      serviceCode="red_team"
      eyebrow="OFFENSIVE SECURITY · FULL-SCOPE SIMULATION"
      titleLead="Adversary Simulation &"
      titleAccent="Red Teaming"
      subtitle="Goal-oriented offensive engagements measuring how your engineering team, infrastructure, and telemetry withstand a realistic adversary pursuing critical business assets."
      standards={["NIST SP 800-115", "MITRE ATT&CK Informed", "Signed Rules of Engagement", "CWE & CVSS"]}
      testAreas={[
        "External perimeter reconnaissance, exposed services, and initial access paths",
        "Privilege escalation, credential hygiene, and lateral movement across environments",
        "Chained application, API, and cloud misconfigurations targeting crown-jewel assets",
        "Detection, alerting, and incident-response telemetry verification under realistic activity",
        "Strict out-of-band safety controls, emergency escalation contacts, and agreed blast-radius boundaries",
      ]}
      deliverables={[
        "End-to-end kill-chain narrative documenting every verified attack path",
        "Detection-gap analysis mapping offensive actions against defensive visibility",
        "Prioritized engineering and architectural hardening roadmap",
        "Executive debrief and technical walkthrough with your security and engineering leads",
      ]}
    />
  );
}
