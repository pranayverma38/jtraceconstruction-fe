/**
 * Sends the contact-form notification e-mail through Cloudflare's Email Sending REST API.
 * https://developers.cloudflare.com/email-service/api/send-emails/rest-api/
 */

const CLOUDFLARE_API_BASE = "https://api.cloudflare.com/client/v4";
const DEFAULT_EMAIL_TO = "support@jgpov.com";
const DEFAULT_EMAIL_FROM = "submission@inquiry.jtraceconstruction.com";

// Submissions with a budget strictly above this (in $K) are flagged as high priority.
const HIGH_PRIORITY_BUDGET_THRESHOLD = 80;

export type ContactSubmission = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  budget: number;
  projectDescription?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
};

const UTM_KEYS = ["utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent"] as const;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

function subjectFor(budget: number) {
  const priority = budget > HIGH_PRIORITY_BUDGET_THRESHOLD ? "High Priority" : "Medium Priority";
  return `${priority} - Form Submission`;
}

function rowsFor(data: ContactSubmission): [string, string][] {
  const rows: [string, string][] = [
    ["Name", `${data.firstName} ${data.lastName}`],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Budget", `$${data.budget}K`],
  ];
  if (data.projectDescription?.trim()) rows.push(["Project description", data.projectDescription.trim()]);
  for (const key of UTM_KEYS) {
    const value = data[key];
    if (value) rows.push([key, value]);
  }
  return rows;
}

function bodyFor(data: ContactSubmission) {
  const rows = rowsFor(data);
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<h2>New contact form submission</h2><table cellpadding="4">${rows
    .map(([label, value]) => `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value).replace(/\n/g, "<br/>")}</td></tr>`)
    .join("")}</table>`;
  return { text, html };
}

/**
 * Sends a notification e-mail for a contact-form submission. Throws if the Cloudflare
 * credentials are missing or if the Cloudflare API reports a failure.
 */
export async function sendContactNotificationEmail(data: ContactSubmission) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  if (!accountId || !apiToken) {
    throw new Error("Cloudflare email service is not configured: missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN.");
  }

  const to = process.env.CONTACT_EMAIL_TO || DEFAULT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM || DEFAULT_EMAIL_FROM;
  const { text, html } = bodyFor(data);

  const res = await fetch(`${CLOUDFLARE_API_BASE}/accounts/${accountId}/email/sending/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ to, from, subject: subjectFor(data.budget), html, text }),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new Error(`Cloudflare email send failed (${res.status}): ${JSON.stringify(json?.errors ?? json)}`);
  }
  return json as { success: true; result: { message_id: string } };
}
