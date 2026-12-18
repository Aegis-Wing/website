import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

// Load .env.local manually so this script works with plain `node`
const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const val = match[2].trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

const host = process.env.TITAN_SMTP_HOST || process.env.SMTP_HOST || "smtp.titan.email";
const port = Number(process.env.TITAN_SMTP_PORT || process.env.SMTP_PORT || 465);
const secure = port === 465;
const user = process.env.TITAN_SMTP_USER || process.env.SMTP_USER || "contact@aegiswing.com";
const pass = process.env.TITAN_SMTP_PASSWORD || process.env.SMTP_PASS || "";
const recipient = process.env.NOTIFY_EMAIL || "contact@aegiswing.com";

if (!pass) {
  console.error("[ERROR] TITAN_SMTP_PASSWORD is empty in .env.local.");
  console.error("Add your Titan Mail password (or app-specific password) to .env.local and run `npm run test:mail` again.");
  process.exit(1);
}

console.log(`Testing Titan SMTP connection to ${host}:${port} as ${user}...`);

const transporter = nodemailer.createTransport({
  host,
  port,
  secure,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  auth: { user, pass },
  tls: { rejectUnauthorized: true },
});

try {
  await transporter.verify();
  console.log("[OK] SMTP authentication verified.");

  const info = await transporter.sendMail({
    from: `"Aegis Wing Scoping" <${user}>`,
    to: recipient,
    subject: "[TEST] Aegis Wing Website SMTP Delivery Verified",
    text: `Your Aegis Wing website inquiry form is now connected to Titan Mail (${host}:${port}) and delivering directly to ${recipient}.\n\nTimestamp: ${new Date().toISOString()}`,
  });

  console.log(`[OK] Test email delivered to ${recipient}. Message ID: ${info.messageId}`);
} catch (err) {
  console.error("[FAILED] SMTP test failed:", err.message);
  process.exit(1);
}
