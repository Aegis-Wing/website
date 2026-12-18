import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const CISA_FEED_URL =
  "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
let cachedResponse = null;
let cachedAt = 0;

// Verified fallback snapshot of historically notable public CISA KEV entries
// Ensures the watch feed never renders a broken/empty state if CISA is unreachable.
const FALLBACK_SNAPSHOT = {
  source: "cached_snapshot",
  dateReleased: "2026-12-01T00:00:00Z",
  vulnerabilities: [
    {
      cveID: "CVE-2024-3400",
      vendorProject: "Palo Alto Networks",
      product: "PAN-OS",
      vulnerabilityName: "PAN-OS OS Command Injection Vulnerability",
      dateAdded: "2024-04-12",
      shortDescription: "Command injection in GlobalProtect feature allows unauthenticated remote code execution with root privileges.",
      knownRansomwareCampaignUse: "Unknown",
    },
    {
      cveID: "CVE-2024-21762",
      vendorProject: "Fortinet",
      product: "FortiOS",
      vulnerabilityName: "FortiOS Out-of-Bound Write Vulnerability",
      dateAdded: "2024-02-09",
      shortDescription: "Out-of-bounds write vulnerability allows a remote unauthenticated attacker to execute arbitrary code via crafted HTTP requests.",
      knownRansomwareCampaignUse: "Unknown",
    },
    {
      cveID: "CVE-2023-4966",
      vendorProject: "Citrix",
      product: "NetScaler ADC and NetScaler Gateway",
      vulnerabilityName: "Citrix Bleed Buffer Overflow Vulnerability",
      dateAdded: "2023-10-18",
      shortDescription: "Sensitive information disclosure allowing unauthenticated session token extraction from memory.",
      knownRansomwareCampaignUse: "Known",
    },
    {
      cveID: "CVE-2023-34362",
      vendorProject: "Progress",
      product: "MOVEit Transfer",
      vulnerabilityName: "MOVEit Transfer SQL Injection Vulnerability",
      dateAdded: "2023-06-02",
      shortDescription: "SQL injection vulnerability allowing unauthenticated remote attackers to gain unauthorized database access.",
      knownRansomwareCampaignUse: "Known",
    },
    {
      cveID: "CVE-2023-22515",
      vendorProject: "Atlassian",
      product: "Confluence Data Center and Server",
      vulnerabilityName: "Confluence Broken Access Control Vulnerability",
      dateAdded: "2023-10-05",
      shortDescription: "Broken access control allows external attackers to create unauthorized administrator accounts.",
      knownRansomwareCampaignUse: "Known",
    },
    {
      cveID: "CVE-2021-44228",
      vendorProject: "Apache",
      product: "Log4j2",
      vulnerabilityName: "Log4j2 Remote Code Execution (Log4Shell)",
      dateAdded: "2021-12-10",
      shortDescription: "Improper input validation in JNDI lookup features allows unauthenticated remote code execution.",
      knownRansomwareCampaignUse: "Known",
    },
  ],
};

export async function GET() {
  const now = Date.now();
  if (cachedResponse && now - cachedAt < CACHE_TTL_MS) {
    return NextResponse.json(cachedResponse, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(CISA_FEED_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 21600 },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`CISA HTTP ${res.status}`);
    }

    const data = await res.json();
    const sorted = (Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [])
      .slice()
      .sort((a, b) => (b.dateAdded || "").localeCompare(a.dateAdded || ""))
      .slice(0, 12);

    if (sorted.length === 0) {
      throw new Error("Empty CISA payload");
    }

    cachedResponse = {
      source: "live_cached",
      lastUpdated: data.dateReleased || new Date().toISOString(),
      vulnerabilities: sorted,
    };
    cachedAt = now;

    return NextResponse.json(cachedResponse, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      {
        source: "cached_snapshot",
        lastUpdated: FALLBACK_SNAPSHOT.dateReleased,
        vulnerabilities: FALLBACK_SNAPSHOT.vulnerabilities,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      }
    );
  }
}
