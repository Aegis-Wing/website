import ServiceDetailTemplate from "../../components/ServiceDetailTemplate";

export const metadata = {
  title: "Mobile Application VAPT (iOS & Android)",
  description:
    "Static and dynamic mobile app penetration testing for Android and iOS informed by OWASP MASVS, MASTG, and MASWE.",
  alternates: { canonical: "/services/mobile-vapt" },
  openGraph: {
    title: "Mobile Application VAPT | Aegis Wing",
    description:
      "Manual Android and iOS security testing guided by OWASP MASVS, MASTG, and MASWE.",
    url: "/services/mobile-vapt",
    siteName: "Aegis Wing",
    type: "website",
  },
};

export default function MobileVaptPage() {
  return (
    <ServiceDetailTemplate
      slug="mobile-vapt"
      serviceCode="mobile_vapt"
      eyebrow="OFFENSIVE SECURITY · IOS & ANDROID"
      titleLead="Mobile Application"
      titleAccent="VAPT."
      accentClass="text-lime"
      icon="📱"
      iconVariant="lime"
      subtitle="Static binary review and dynamic runtime testing for iOS (IPA) and Android (APK/AAB) applications, covering local storage, cryptography, deep links, transport security, and backend APIs."
      standards={["OWASP MASVS", "OWASP MASTG", "OWASP MASWE", "CVSS & CWE"]}
      testAreas={[
        "Insecure local data storage, caches, logs, keychain/keystore, and backup exposure",
        "TLS configuration, certificate pinning review, and traffic interception testing",
        "Authentication, biometric implementation flaws, and session token handling",
        "Reverse engineering exposure, hardcoded secrets, and debug/export configurations",
        "Deep links, WebView bridges, IPC components, and paired backend API controls",
      ]}
      deliverables={[
        "Platform-specific findings mapped to OWASP MASVS/MASWE categories",
        "Step-by-step reproduction steps with runtime evidence and screenshots",
        "Actionable remediation guidance for Swift, Kotlin, React Native, or Flutter",
        "Patch verification retest where included in the engagement scope",
      ]}
    />
  );
}
