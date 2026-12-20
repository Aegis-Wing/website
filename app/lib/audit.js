import fs from "fs";
import path from "path";
import crypto from "crypto";

function resolveWritableDataDir() {
  const localDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    const probe = path.join(localDir, ".write-test");
    fs.writeFileSync(probe, "1", "utf8");
    fs.unlinkSync(probe);
    return localDir;
  } catch {
    const tmpDir = path.join("/tmp", "aegis-data");
    try {
      if (!fs.existsSync(tmpDir)) {
        fs.mkdirSync(tmpDir, { recursive: true });
      }
      return tmpDir;
    } catch {
      return null;
    }
  }
}

const DATA_DIR = resolveWritableDataDir();
const AUDIT_FILE = DATA_DIR ? path.join(DATA_DIR, "audit_log.json") : null;

function ensureAuditFile() {
  if (!DATA_DIR || !AUDIT_FILE) return false;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(AUDIT_FILE)) {
      fs.writeFileSync(AUDIT_FILE, JSON.stringify([], null, 2), "utf8");
    }
    return true;
  } catch (err) {
    console.warn("[AUDIT LOG SKIP] Filesystem not writable:", err.message);
    return false;
  }
}

export function recordAuditEvent({ event_type, reference, actor = "system", details = {}, ip = "127.0.0.1" }) {
  const auditEntry = {
    id: `AUD-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
    timestamp: new Date().toISOString(),
    event_type,
    reference: reference || null,
    actor,
    ip: ip ? ip.replace(/\.\d+$/, ".0") : "internal",
    details,
  };

  try {
    if (!ensureAuditFile()) {
      console.log(`[AUDIT LOG] ${auditEntry.timestamp} [${event_type}] Ref: ${reference || "N/A"} by ${actor}`);
      return auditEntry;
    }

    const raw = fs.readFileSync(AUDIT_FILE, "utf8");
    let logs = [];
    try {
      logs = JSON.parse(raw);
      if (!Array.isArray(logs)) logs = [];
    } catch {
      logs = [];
    }

    logs.unshift(auditEntry);
    if (logs.length > 1000) logs = logs.slice(0, 1000);

    const tmpFile = `${AUDIT_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(logs, null, 2), "utf8");
    fs.renameSync(tmpFile, AUDIT_FILE);

    console.log(`[AUDIT LOG] ${auditEntry.timestamp} [${event_type}] Ref: ${reference || "N/A"} by ${actor}`);
    return auditEntry;
  } catch (err) {
    console.warn("[AUDIT LOG ERROR]", err.message);
    return auditEntry;
  }
}

export function getAuditLogs(filterRef = null, limit = 50) {
  try {
    if (!ensureAuditFile()) return [];
    const raw = fs.readFileSync(AUDIT_FILE, "utf8");
    const logs = JSON.parse(raw);
    if (!Array.isArray(logs)) return [];
    if (filterRef) {
      return logs.filter((l) => l.reference === filterRef).slice(0, limit);
    }
    return logs.slice(0, limit);
  } catch {
    return [];
  }
}
