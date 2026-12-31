"use client";

import { useEffect, useState } from "react";

const SAMPLE_FINDINGS = {
  web_vapt: [
    "FINDING · CWE-639 · Authorization Bypass Through User-Controlled Key",
    "VECTOR  · CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N (8.1 High)",
    "POC     · GET /api/v2/invoices/10492 (Tenant-B token -> 200 OK)",
    "FIX     · Enforce server-side org_id ownership check on query scope",
  ],
  api_vapt: [
    "FINDING · API1:2023 · Broken Object Level Authorization (BOLA)",
    "VECTOR  · CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N (7.1 High)",
    "POC     · PATCH /v1/users/8841/role -> elevated to tenant_admin",
    "FIX     · Bind resource lookup to authenticated JWT subject claim",
  ],
  mobile_vapt: [
    "FINDING · MASVS-STORAGE-1 · Unencrypted Session Token in Local Cache",
    "VECTOR  · CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N (6.8 Medium)",
    "POC     · adb backup / SharedPreferences -> plaintext refresh_token",
    "FIX     · Migrate tokens to Android Keystore / iOS Keychain (AfterFirstUnlock)",
  ],
  cloud_infra: [
    "FINDING · CIS AWS 1.16 · Over-Permissive Cross-Account IAM Role",
    "VECTOR  · CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:H/A:N (9.0 Critical)",
    "POC     · sts:AssumeRole with wildcard Principal -> s3:GetObject *",
    "FIX     · Restrict Trust Policy with ExternalId & least-privilege ARN",
  ],
  red_team: [
    "FINDING · ATT&CK T1078 · Valid Account Pivot to Internal CI Runner",
    "VECTOR  · Impact: High · Detection Gap: Alert not triggered in SIEM",
    "POC     · Exposed staging token -> internal artifact registry read",
    "FIX     · Enforce short-lived OIDC tokens & anomaly alerting on CI",
  ],
};

export default function TerminalFinding({ domainId = "web_vapt" }) {
  const lines = SAMPLE_FINDINGS[domainId] || SAMPLE_FINDINGS.web_vapt;
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    setVisibleCount(1);
    let current = 1;
    const timer = setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= lines.length) clearInterval(timer);
    }, 260);
    return () => clearInterval(timer);
  }, [domainId, lines.length]);

  return (
    <div className="terminal-finding-box" aria-label="Sanitized sample finding output">
      <div className="terminal-finding-bar">
        <span className="terminal-finding-label">SANITIZED SAMPLE OUTPUT</span>
        <span className="terminal-finding-status">MANUAL VERIFICATION</span>
      </div>
      <div className="terminal-finding-lines">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={`${domainId}-${i}`} className="terminal-finding-line">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
