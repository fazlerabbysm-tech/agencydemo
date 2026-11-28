import { siteConfig } from "@/lib/site-config";
import type {
  DailyProviderUsage,
  EmailTemplateStep,
  OutreachProspect,
  OutreachSettings,
} from "@/lib/admin-store";

export interface BrevoListSummary {
  id: number;
  name: string;
  totalSubscribers: number;
}

export interface BrevoMappedContact {
  email: string;
  firstName: string;
  businessName: string;
  businessType: string;
  problem: string;
  city: string;
  website: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function interpolateTokens(
  input: string,
  prospect: Pick<
    OutreachProspect,
    "firstName" | "businessName" | "businessType" | "problem" | "city" | "website"
  >
): string {
  const businessName = prospect.businessName?.trim() || "your business";
  const firstName =
    prospect.firstName?.trim() ||
    (prospect.businessName?.trim()
      ? `${prospect.businessName.trim()} team`
      : "there");
  const businessType = prospect.businessType?.trim() || "local service";
  const problem =
    prospect.problem?.trim() ||
    "getting steady local inquiries from search and maps";
  const city = prospect.city?.trim() || "your area";
  const website = prospect.website?.trim() || "your website";

  return input
    .replace(/\{\{\s*first_name\s*\}\}/gi, firstName)
    .replace(/\{\{\s*business_name\s*\}\}/gi, businessName)
    .replace(/\{\{\s*business_type\s*\}\}/gi, businessType)
    .replace(/\{\{\s*problem\s*\}\}/gi, problem)
    .replace(/\{\{\s*city\s*\}\}/gi, city)
    .replace(/\{\{\s*website\s*\}\}/gi, website);
}

export function resolveSenderSignOff(
  fromEmail?: string,
  fallbackName?: string
): string {
  const key = (fromEmail || "").trim().toLowerCase();
  if (key === "fazz@katella.digital") return "Fazz";
  if (key === "sabib@katella.digital") return "Sabib";
  if (key === "team@katella.digital") return "Katella Team";
  if (key === "connect@katella.digital") return "Katella Digital";
  if (key === "info@katella.digital") return "Katella Digital";
  return fallbackName?.trim() || "Katella Digital";
}

/**
 * Renders outreach emails in 100% pure plain-text format (zero HTML footer,
 * zero images, zero buttons, zero links, zero tracking pixels) to maximize
 * Gmail Primary Inbox placement. `html` is returned only for the dashboard preview modal.
 */
export function renderPersonalizedEmail(
  template: EmailTemplateStep,
  prospect: Pick<
    OutreachProspect,
    "email" | "firstName" | "businessName" | "businessType" | "problem" | "city" | "website"
  >,
  settings: OutreachSettings,
  fromEmail?: string
): { subject: string; html: string; text: string } {
  const subject = interpolateTokens(template.subject, prospect);
  const plainBody = interpolateTokens(template.body, prospect).trim();
  const signOffName = resolveSenderSignOff(
    fromEmail || settings.senderEmail,
    settings.senderName
  );

  const text = `${plainBody}\n\nThanks,\n${signOffName}\nKatella Digital · Anaheim, CA\n${siteConfig.phone}`;

  // Clean plain-text preview HTML (used only in dashboard preview modal; outreach sends pure text/plain)
  const paragraphsHtml = plainBody
    .split(/\n{2,}/)
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      const escaped = escapeHtml(trimmed).replace(/\n/g, "<br />");
      return `<p style="margin:0 0 14px 0;">${escaped}</p>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:24px;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.65;color:#1a1a1a;">
  <div style="max-width:600px;">
    ${paragraphsHtml}
    <p style="margin:18px 0 0 0;">
      Thanks,<br />
      ${escapeHtml(signOffName)}<br />
      <span style="color:#555555;font-size:14px;">Katella Digital &middot; Anaheim, CA</span><br />
      <span style="color:#555555;font-size:14px;">${escapeHtml(siteConfig.phone)}</span>
    </p>
  </div>
</body>
</html>`;

  return { subject, html, text };
}

export async function sendViaBrevoApi(params: {
  to: string;
  toName?: string;
  fromName: string;
  fromEmail: string;
  replyToEmail: string;
  subject: string;
  html?: string;
  text?: string;
  plainTextOnly?: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "BREVO_API_KEY not configured." };
  }
  try {
    const payload: Record<string, unknown> = {
      sender: { name: params.fromName, email: params.fromEmail },
      to: [{ email: params.to, name: params.toName || undefined }],
      replyTo: { email: params.replyToEmail, name: params.fromName },
      subject: params.subject,
    };

    if (params.plainTextOnly && params.text) {
      // Pure text/plain mode: omits htmlContent so Brevo cannot inject HTML open-tracking pixels
      payload.textContent = params.text;
    } else {
      if (params.html) payload.htmlContent = params.html;
      if (params.text) payload.textContent = params.text;
    }

    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errText = await res.text();
      return {
        ok: false,
        error: `Brevo API (${res.status}): ${errText.slice(0, 220)}`,
      };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Brevo API request failed",
    };
  }
}

export async function sendViaResendApi(params: {
  to: string;
  toName?: string;
  fromName: string;
  fromEmail: string;
  replyToEmail: string;
  subject: string;
  html?: string;
  text?: string;
  plainTextOnly?: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY not configured." };
  }
  try {
    const payload: Record<string, unknown> = {
      from: `${params.fromName} <${params.fromEmail}>`,
      to: [params.to],
      reply_to: params.replyToEmail,
      subject: params.subject,
    };

    if (params.plainTextOnly && params.text) {
      payload.text = params.text;
    } else {
      if (params.html) payload.html = params.html;
      if (params.text) payload.text = params.text;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errText = await res.text();
      return {
        ok: false,
        error: `Resend API (${res.status}): ${errText.slice(0, 220)}`,
      };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Resend API request failed",
    };
  }
}

/**
 * Picks the next campaign sender email in round-robin rotation across
 * fazz@katella.digital, sabib@katella.digital, connect@katella.digital, and team@katella.digital.
 */
export function resolveCampaignSenderEmail(
  settings: OutreachSettings,
  todayUsage?: DailyProviderUsage,
  explicitFromEmail?: string
): string {
  if (explicitFromEmail?.trim()) {
    return explicitFromEmail.trim().toLowerCase();
  }
  const pool = (settings.campaignSenderEmails || [])
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes("@"));
  if (pool.length > 0) {
    const totalToday = (todayUsage?.brevo ?? 0) + (todayUsage?.resend ?? 0);
    return pool[totalToday % pool.length];
  }
  return (
    settings.senderEmail ||
    process.env.SENDER_EMAIL ||
    "fazz@katella.digital"
  );
}

/**
 * Resolves a clean human sender name (no corporate pipes/branding clutter)
 * so outreach emails look natural in Gmail Primary Inbox.
 */
export function resolveSenderDisplayName(
  fromEmail: string,
  fallbackName: string
): string {
  const key = fromEmail.trim().toLowerCase();
  if (key === "fazz@katella.digital") return "Fazz";
  if (key === "sabib@katella.digital") return "Sabib";
  if (key === "team@katella.digital") return "Katella Team";
  if (key === "connect@katella.digital") return "Katella Digital";
  if (key === "info@katella.digital") return "Katella Digital";
  return fallbackName;
}

/**
 * Sends an outreach email via Brevo API and/or Resend API with automatic daily quota split
 * (default: Brevo 300/day + Resend 100/day = 400/day), round-robin campaign sender rotation,
 * and automatic provider failover.
 */
export async function sendOutreachEmail(params: {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  text?: string;
  settings: OutreachSettings;
  todayUsage?: DailyProviderUsage;
  explicitFromEmail?: string;
}): Promise<{
  ok: boolean;
  provider: "brevo" | "resend" | "dry-run";
  fromEmail: string;
  error?: string;
}> {
  const {
    to,
    toName,
    subject,
    html,
    text,
    settings,
    todayUsage,
    explicitFromEmail,
  } = params;

  const hasBrevo = Boolean(process.env.BREVO_API_KEY);
  const hasResend = Boolean(process.env.RESEND_API_KEY);

  const fromEmail = resolveCampaignSenderEmail(
    settings,
    todayUsage,
    explicitFromEmail
  );
  const fromName = resolveSenderDisplayName(
    fromEmail,
    settings.senderName || process.env.SENDER_NAME || "Katella Digital"
  );
  const replyToEmail =
    settings.replyToEmail || process.env.CONTACT_EMAIL || "info@katella.digital";

  if (!hasBrevo && !hasResend) {
    console.log(
      `[DRY-RUN OUTREACH] From: ${fromEmail} | To: ${to} | Subject: ${subject}`
    );
    return { ok: true, provider: "dry-run", fromEmail };
  }

  const brevoUsed = todayUsage?.brevo ?? 0;
  const resendUsed = todayUsage?.resend ?? 0;
  const brevoCap = Math.max(0, settings.brevoDailyLimit ?? 300);
  const resendCap = Math.max(0, settings.resendDailyLimit ?? 100);

  // Determine ordered provider candidates based on mode & remaining provider quota
  const order: Array<"brevo" | "resend"> = [];
  if (settings.sendProvider === "brevo") {
    if (hasBrevo) order.push("brevo");
    else if (hasResend) order.push("resend");
  } else if (settings.sendProvider === "resend") {
    if (hasResend) order.push("resend");
    else if (hasBrevo) order.push("brevo");
  } else {
    // Auto-Split mode: proportionally balance Brevo (300/day) & Resend (100/day) = 400/day
    // so both verified domain senders warm up and deliver together from Email #1, with instant failover.
    const brevoHasRoom = hasBrevo && brevoUsed < brevoCap;
    const resendHasRoom = hasResend && resendUsed < resendCap;

    if (brevoHasRoom && resendHasRoom) {
      const brevoRatio = brevoCap > 0 ? brevoUsed / brevoCap : 1;
      const resendRatio = resendCap > 0 ? resendUsed / resendCap : 1;
      if (brevoRatio <= resendRatio) {
        order.push("brevo", "resend");
      } else {
        order.push("resend", "brevo");
      }
    } else if (brevoHasRoom) {
      order.push("brevo");
    } else if (resendHasRoom) {
      order.push("resend");
    }

    if (order.length === 0) {
      return {
        ok: false,
        provider: hasBrevo ? "brevo" : "resend",
        fromEmail,
        error: "Both Brevo and Resend daily quotas are reached for today.",
      };
    }
  }

  let lastError = "Email delivery failed.";
  let lastProvider: "brevo" | "resend" = order[0];

  for (const provider of order) {
    lastProvider = provider;
    const res =
      provider === "brevo"
        ? await sendViaBrevoApi({
            to,
            toName,
            fromName,
            fromEmail,
            replyToEmail,
            subject,
            html,
            text,
            plainTextOnly: Boolean(text),
          })
        : await sendViaResendApi({
            to,
            toName,
            fromName,
            fromEmail,
            replyToEmail,
            subject,
            html,
            text,
            plainTextOnly: Boolean(text),
          });

    if (res.ok) {
      return { ok: true, provider, fromEmail };
    }
    lastError = res.error || lastError;
  }

  return { ok: false, provider: lastProvider, fromEmail, error: lastError };
}

/**
 * Shared transactional helper for website Contact Form notifications & visitor Thank-You emails.
 * Strictly sends from info@katella.digital (never marketing campaign addresses),
 * preferring Brevo/Resend with automatic failover.
 */
export async function sendTransactionalEmail(params: {
  to: string;
  toName?: string;
  subject: string;
  html: string;
  text?: string;
  replyToEmail?: string;
}): Promise<{
  ok: boolean;
  provider: "resend" | "brevo" | "dry-run";
  error?: string;
}> {
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasBrevo = Boolean(process.env.BREVO_API_KEY);

  const fromName = process.env.SENDER_NAME || "Katella Digital";
  const fromEmail =
    process.env.TRANSACTIONAL_SENDER_EMAIL ||
    process.env.CONTACT_EMAIL ||
    "info@katella.digital";
  const replyToEmail =
    params.replyToEmail || process.env.CONTACT_EMAIL || "info@katella.digital";

  if (!hasResend && !hasBrevo) {
    return { ok: true, provider: "dry-run" };
  }

  // Try Brevo first (katella.digital is verified & authenticated), fail over to Resend if needed
  if (hasBrevo) {
    const b = await sendViaBrevoApi({
      to: params.to,
      toName: params.toName,
      fromName,
      fromEmail,
      replyToEmail,
      subject: params.subject,
      html: params.html,
      text: params.text,
    });
    if (b.ok) return { ok: true, provider: "brevo" };
    if (!hasResend) return { ok: false, provider: "brevo", error: b.error };
  }

  const r = await sendViaResendApi({
    to: params.to,
    toName: params.toName,
    fromName,
    fromEmail,
    replyToEmail,
    subject: params.subject,
    html: params.html,
    text: params.text,
  });
  return { ok: r.ok, provider: "resend", error: r.error };
}

export async function fetchBrevoLists(): Promise<{
  connected: boolean;
  lists: BrevoListSummary[];
  error?: string;
}> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return {
      connected: false,
      lists: [],
      error: "BREVO_API_KEY is not configured yet.",
    };
  }

  try {
    const res = await fetch(
      "https://api.brevo.com/v3/contacts/lists?limit=50&offset=0&sort=desc",
      {
        headers: {
          "api-key": apiKey,
          accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      const text = await res.text();
      return {
        connected: false,
        lists: [],
        error: `Brevo error (${res.status}): ${text.slice(0, 200)}`,
      };
    }

    const data = (await res.json()) as {
      lists?: Array<{
        id: number;
        name: string;
        uniqueSubscribers?: number;
        totalSubscribers?: number;
      }>;
    };

    const lists: BrevoListSummary[] = (data.lists || []).map((item) => ({
      id: item.id,
      name: item.name,
      totalSubscribers: item.uniqueSubscribers ?? item.totalSubscribers ?? 0,
    }));

    return { connected: true, lists };
  } catch (err) {
    return {
      connected: false,
      lists: [],
      error: err instanceof Error ? err.message : "Failed to reach Brevo API",
    };
  }
}

function pickAttr(
  attrs: Record<string, unknown> | undefined,
  keys: string[]
): string {
  if (!attrs) return "";
  const lowerMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(attrs)) {
    lowerMap.set(k.toLowerCase(), v);
  }
  for (const key of keys) {
    const val = lowerMap.get(key.toLowerCase());
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return "";
}

export async function fetchBrevoListContacts(
  listId: number,
  maxContacts = 25000
): Promise<{ ok: boolean; contacts: BrevoMappedContact[]; error?: string }> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return { ok: false, contacts: [], error: "BREVO_API_KEY not configured." };
  }

  const collected: BrevoMappedContact[] = [];
  const pageSize = 500;
  let offset = 0;

  try {
    while (collected.length < maxContacts) {
      const res = await fetch(
        `https://api.brevo.com/v3/contacts/lists/${listId}/contacts?limit=${pageSize}&offset=${offset}`,
        {
          headers: {
            "api-key": apiKey,
            accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!res.ok) {
        const text = await res.text();
        return {
          ok: false,
          contacts: [],
          error: `Brevo contacts error (${res.status}): ${text.slice(0, 200)}`,
        };
      }

      const data = (await res.json()) as {
        contacts?: Array<{
          email?: string;
          emailBlacklisted?: boolean;
          attributes?: Record<string, unknown>;
        }>;
      };

      const rows = data.contacts || [];
      for (const row of rows) {
        if (!row.email || row.emailBlacklisted) continue;
        const attrs = row.attributes;
        const explicitBusiness = pickAttr(attrs, [
          "BUSINESS_NAME",
          "BUSINESSNAME",
          "COMPANY",
          "COMPANY_NAME",
          "COMPANYNAME",
          "BUSINESS",
          "ORG",
          "ORGANIZATION",
          "BRAND",
          "SHOP_NAME",
          "STORE_NAME",
        ]);
        const explicitFirst = pickAttr(attrs, [
          "FIRSTNAME",
          "FNAME",
          "FIRST_NAME",
          "CONTACT_NAME",
          "OWNER",
          "OWNER_NAME",
        ]);
        const genericName = pickAttr(attrs, ["NAME"]);

        // Many Brevo B2B lists store the business name in `NAME` (e.g. "One Call Services").
        // Prefer explicit company fields first; if absent, map `NAME` to businessName cleanly.
        const businessName = explicitBusiness || genericName;
        const firstName =
          explicitFirst || (explicitBusiness ? genericName : "");

        collected.push({
          email: row.email.trim().toLowerCase(),
          firstName,
          businessName,
          businessType: pickAttr(attrs, [
            "BUSINESS_TYPE",
            "INDUSTRY",
            "NICHE",
            "CATEGORY",
            "VERTICAL",
          ]),
          problem: pickAttr(attrs, [
            "PROBLEM",
            "PAIN_POINT",
            "ISSUE",
            "WEBSITE_ISSUE",
            "CHALLENGE",
            "GAP",
            "NOTES",
          ]),
          city: pickAttr(attrs, ["CITY", "LOCATION", "STATE", "AREA"]),
          website: pickAttr(attrs, ["WEBSITE", "URL", "DOMAIN", "SITE"]),
        });
      }

      if (rows.length < pageSize) break;
      offset += pageSize;
    }

    return { ok: true, contacts: collected };
  } catch (err) {
    return {
      ok: false,
      contacts: [],
      error: err instanceof Error ? err.message : "Brevo sync failed",
    };
  }
}
