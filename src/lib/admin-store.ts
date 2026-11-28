import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import zlib from "zlib";
import { siteConfig } from "@/lib/site-config";

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "archived";

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
  status: LeadStatus;
  notes: string;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export type ProspectStatus =
  | "active"
  | "completed"
  | "replied"
  | "unsubscribed"
  | "bounced";

export interface OutreachProspect {
  id: string;
  email: string;
  firstName: string;
  businessName: string;
  businessType: string;
  problem: string;
  city: string;
  website: string;
  brevoListId?: number;
  brevoListName?: string;
  /** 0 = queued, 1 = initial sent, 2 = FU #1 sent, 3 = FU #2 sent, 4 = FU #3 (final) sent */
  stage: 0 | 1 | 2 | 3 | 4;
  status: ProspectStatus;
  lastSentAt?: string;
  nextFollowUpAt?: string;
  lastError?: string;
  createdAt: string;
}

export interface EmailTemplateStep {
  step: 1 | 2 | 3 | 4;
  label: string;
  delayDays: number;
  subject: string;
  headline: string;
  body: string;
  ctaText: string;
  ctaUrl: string;
}

export type SendProviderMode = "auto" | "brevo" | "resend";

export const DEFAULT_CAMPAIGN_SENDERS = [
  "fazz@katella.digital",
  "sabib@katella.digital",
  "connect@katella.digital",
  "team@katella.digital",
] as const;

export const SENDER_DISPLAY_NAMES: Record<string, string> = {
  "fazz@katella.digital": "Fazz | Katella Digital",
  "sabib@katella.digital": "Sabib | Katella Digital",
  "team@katella.digital": "Team | Katella Digital",
  "connect@katella.digital": "Katella Digital",
  "info@katella.digital": "Katella Digital",
};

export interface OutreachSettings {
  dailyLimit: number;
  brevoDailyLimit: number;
  resendDailyLimit: number;
  sendProvider: SendProviderMode;
  senderName: string;
  senderEmail: string;
  /** Pool of verified campaign sender emails rotated evenly across outreach & follow-ups */
  campaignSenderEmails: string[];
  replyToEmail: string;
  autoFollowUpEnabled: boolean;
  activeBrevoListId?: number;
  activeBrevoListName?: string;
}

export interface DailyProviderUsage {
  brevo: number;
  resend: number;
}

export interface OutreachSendLog {
  id: string;
  prospectId: string;
  prospectEmail: string;
  businessName: string;
  step: 1 | 2 | 3 | 4;
  subject: string;
  provider: "brevo" | "resend" | "dry-run";
  senderEmail?: string;
  status: "sent" | "failed" | "dry-run";
  error?: string;
  sentAt: string;
}

export const BREVO_NEWSLETTER_LIST_ID =
  Number(process.env.BREVO_NEWSLETTER_LIST_ID) || 5;
export const BREVO_NEWSLETTER_LIST_NAME = "Katella Website Newsletter";

export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: string;
  brevoListId: number;
  brevoListName: string;
  brevoSynced: boolean;
  subscribedAt: string;
}

export interface AdminDatabase {
  leads: ContactLead[];
  prospects: OutreachProspect[];
  newsletterSubscribers: NewsletterSubscriber[];
  templates: EmailTemplateStep[];
  settings: OutreachSettings;
  dailyCounts: Record<string, number>;
  dailyProviderCounts: Record<string, DailyProviderUsage>;
  logs: OutreachSendLog[];
}

export interface IntegrationStatus {
  storageMode: "upstash-redis" | "local-file";
  brevoConfigured: boolean;
  resendConfigured: boolean;
  cronSecretConfigured: boolean;
  customAdminPassword: boolean;
}

const REDIS_DB_KEY = "katella:admin:db:v1";

export function getDefaultTemplates(): EmailTemplateStep[] {
  return [
    {
      step: 1,
      label: "Email 1 — Local Google, Maps & AI Search (Day 0 · Manual)",
      delayDays: 0,
      subject: "Quick question about {{business_name}}",
      headline: "",
      body: `Hi {{first_name}},

I was looking up {{business_type}} companies in {{city}} earlier and came across {{business_name}}.

More local customers are now searching not only on Google Search and Google Maps, but also asking ChatGPT and Gemini who to hire nearby. When a business shows up clearly across all of those places, the right local inquiries come straight to you instead of going to competitors down the street.

We work with local {{business_type}} teams to build that visibility so local homeowners and clients find you first.

If it would be helpful, I'd be glad to hop on a short complimentary consultation and walk you through real local search data for {{business_name}} — where you currently appear, what local people are searching for, and where the clearest room to improve is.

Would a brief 15-minute chat sometime this week make sense?`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 2,
      label: "Follow-up #1 — Local Data Consultation (Day 3 · Auto)",
      delayDays: 3,
      subject: "Re: Quick question about {{business_name}}",
      headline: "",
      body: `Hi {{first_name}},

Just following up on my note from a few days ago in case it got buried during a busy week.

Most {{business_type}} owners I speak with don't get to see the actual numbers behind how many people in {{city}} are searching on Google Maps, Google Search, ChatGPT, and Gemini every month — or which local gaps are quietly costing them calls.

I'm happy to pull that data together for {{business_name}} and go through it with you on a brief complimentary consultation so you have a clear picture of where things stand today. No pressure at all.

Would you be open to a quick 10-minute walkthrough?`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 3,
      label: "Follow-up #2 — Google Ads Alternative (Day 7 · Auto)",
      delayDays: 4,
      subject: "Another angle for {{business_name}}",
      headline: "",
      body: `Hi {{first_name}},

I know organic search and AI visibility aren't always the immediate priority — especially when you want steady local calls coming in sooner rather than waiting months for rankings to build.

If SEO isn't what you're focused on right now, we also set up and manage focused Google Ads campaigns specifically for {{business_type}} businesses so you show up right when local customers are actively looking to hire.

On a quick complimentary consultation, I can share actual search volume and estimated cost-per-inquiry data for {{city}}, so you can see clearly where {{business_name}} stands and whether local search, Google Ads, or a mix makes more sense right now.

Worth a short conversation next week? If it's easier, you can pick a 30-minute time directly here: ${siteConfig.calendlyUrl}`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 4,
      label: "Follow-up #3 — Final Note & Visibility Audit (Day 15 · Auto)",
      delayDays: 8,
      subject: "Closing the loop on {{business_name}}",
      headline: "",
      body: `Hi {{first_name}},

I haven't heard back, so I'll assume now isn't the right time to look at online visibility or paid search for {{business_name}} — and I don't want to keep filling up your inbox.

If bringing in more consistent local leads through Google Search, Google Maps, AI tools like ChatGPT and Gemini, Google Ads, or a stronger website ever moves up your list, you're welcome to reply anytime or book a complimentary data-backed audit and consultation here: ${siteConfig.calendlyUrl}

Wishing you and the team at {{business_name}} a great rest of the month.`,
      ctaText: "",
      ctaUrl: "",
    },
  ];
}

export function getDefaultSettings(): OutreachSettings {
  return {
    dailyLimit: 400,
    brevoDailyLimit: 300,
    resendDailyLimit: 100,
    sendProvider: "auto",
    senderName: process.env.SENDER_NAME || "Katella Digital",
    senderEmail: DEFAULT_CAMPAIGN_SENDERS[0],
    campaignSenderEmails: [...DEFAULT_CAMPAIGN_SENDERS],
    replyToEmail: process.env.CONTACT_EMAIL || "info@katella.digital",
    autoFollowUpEnabled: false,
  };
}

export function createEmptyDb(): AdminDatabase {
  return {
    leads: [],
    prospects: [],
    newsletterSubscribers: [],
    templates: getDefaultTemplates(),
    settings: getDefaultSettings(),
    dailyCounts: {},
    dailyProviderCounts: {},
    logs: [],
  };
}

function getRedisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) return { url: url.replace(/\/$/, ""), token };
  return null;
}

export function getIntegrationStatus(): IntegrationStatus {
  return {
    storageMode: getRedisCredentials() ? "upstash-redis" : "local-file",
    brevoConfigured: Boolean(process.env.BREVO_API_KEY),
    resendConfigured: Boolean(process.env.RESEND_API_KEY),
    cronSecretConfigured: Boolean(process.env.CRON_SECRET),
    customAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
  };
}

function getLocalDbPath(): string {
  if (process.env.VERCEL) {
    return "/tmp/katella-admin-db.json";
  }
  return path.join(process.cwd(), ".data", "katella-admin-db.json");
}

function hydrateDb(raw: Partial<AdminDatabase> | null): AdminDatabase {
  const base = createEmptyDb();
  if (!raw || typeof raw !== "object") return base;
  const rawSettings = raw.settings as Partial<OutreachSettings> | undefined;
  const validProvider: SendProviderMode =
    rawSettings?.sendProvider === "brevo" ||
    rawSettings?.sendProvider === "resend" ||
    rawSettings?.sendProvider === "auto"
      ? rawSettings.sendProvider
      : "auto";

  const rawPool =
    Array.isArray(rawSettings?.campaignSenderEmails) &&
    rawSettings.campaignSenderEmails.some(
      (e) => typeof e === "string" && e.includes("@")
    )
      ? rawSettings.campaignSenderEmails
          .map((e) => String(e).trim().toLowerCase())
          .filter((e) => e.includes("@"))
      : [...DEFAULT_CAMPAIGN_SENDERS];

  const isDeprecatedPool =
    rawPool.includes("promotion@katella.digital") ||
    rawPool.includes("welcome@katella.digital") ||
    rawPool.includes("hello@katella.digital");

  const hydratedPool = isDeprecatedPool
    ? [...DEFAULT_CAMPAIGN_SENDERS]
    : rawPool;

  const hasLegacyTemplates =
    Array.isArray(raw.templates) &&
    raw.templates.some(
      (t) =>
        typeof t?.subject === "string" &&
        (t.subject.includes("Quick idea for {{business_name}}") ||
          (typeof t?.headline === "string" &&
            t.headline.includes("Spotted a quick growth opportunity")))
    );

  return {
    leads: Array.isArray(raw.leads) ? raw.leads : base.leads,
    prospects: Array.isArray(raw.prospects) ? raw.prospects : base.prospects,
    newsletterSubscribers: Array.isArray(raw.newsletterSubscribers)
      ? raw.newsletterSubscribers
      : base.newsletterSubscribers,
    templates:
      Array.isArray(raw.templates) &&
      raw.templates.length === 4 &&
      !hasLegacyTemplates
        ? raw.templates
        : base.templates,
    settings: {
      ...base.settings,
      ...(rawSettings || {}),
      senderEmail: isDeprecatedPool
        ? hydratedPool[0]
        : rawSettings?.senderEmail || hydratedPool[0],
      campaignSenderEmails: hydratedPool,
      sendProvider: validProvider,
    },
    dailyCounts:
      raw.dailyCounts && typeof raw.dailyCounts === "object"
        ? raw.dailyCounts
        : {},
    dailyProviderCounts:
      raw.dailyProviderCounts && typeof raw.dailyProviderCounts === "object"
        ? raw.dailyProviderCounts
        : {},
    logs: Array.isArray(raw.logs) ? raw.logs : [],
  };
}

function encodeRedisPayload(json: string): string {
  return "gz:" + zlib.gzipSync(Buffer.from(json, "utf8")).toString("base64");
}

function decodeRedisPayload(raw: string): string {
  if (raw.startsWith("gz:")) {
    return zlib
      .gunzipSync(Buffer.from(raw.slice(3), "base64"))
      .toString("utf8");
  }
  return raw;
}

export async function readAdminDb(): Promise<AdminDatabase> {
  const redis = getRedisCredentials();
  if (redis) {
    try {
      const res = await fetch(
        `${redis.url}/get/${encodeURIComponent(REDIS_DB_KEY)}`,
        {
          headers: { Authorization: `Bearer ${redis.token}` },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          const decoded = decodeRedisPayload(json.result);
          return hydrateDb(JSON.parse(decoded) as Partial<AdminDatabase>);
        }
      }
      return createEmptyDb();
    } catch (err) {
      console.error("Upstash Redis read error:", err);
      return createEmptyDb();
    }
  }

  const filePath = getLocalDbPath();
  try {
    const content = await fs.readFile(filePath, "utf8");
    return hydrateDb(JSON.parse(content) as Partial<AdminDatabase>);
  } catch {
    return createEmptyDb();
  }
}

export async function writeAdminDb(db: AdminDatabase): Promise<void> {
  const compactDb: AdminDatabase = {
    ...db,
    logs: db.logs.slice(0, 500),
  };
  const serialized = JSON.stringify(compactDb);

  const redis = getRedisCredentials();
  if (redis) {
    const compressed = encodeRedisPayload(serialized);
    const res = await fetch(
      `${redis.url}/set/${encodeURIComponent(REDIS_DB_KEY)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redis.token}`,
          "Content-Type": "text/plain",
        },
        body: compressed,
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Upstash Redis write failed: ${text}`);
    }
    return;
  }

  const filePath = getLocalDbPath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, serialized, "utf8");
}

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function generateId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString("hex")}`;
}

export async function recordContactLead(input: {
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
  source?: string;
}): Promise<ContactLead> {
  const db = await readAdminDb();
  const now = new Date().toISOString();
  const lead: ContactLead = {
    id: generateId("lead"),
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    service: input.service.trim(),
    details: input.details.trim(),
    status: "new",
    notes: "",
    source: input.source || "website-contact-form",
    createdAt: now,
    updatedAt: now,
  };
  db.leads.unshift(lead);
  await writeAdminDb(db);
  return lead;
}

export async function recordNewsletterSubscriber(input: {
  email: string;
  source?: string;
  brevoListId?: number;
  brevoListName?: string;
  brevoSynced?: boolean;
}): Promise<{
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
}> {
  const db = await readAdminDb();
  const cleanEmail = input.email.trim().toLowerCase();
  const listId = input.brevoListId || BREVO_NEWSLETTER_LIST_ID;
  const listName = input.brevoListName || BREVO_NEWSLETTER_LIST_NAME;
  const existing = db.newsletterSubscribers.find(
    (s) => s.email.toLowerCase() === cleanEmail
  );

  if (existing) {
    if (input.brevoSynced && !existing.brevoSynced) {
      existing.brevoSynced = true;
      existing.brevoListId = listId;
      existing.brevoListName = listName;
      await writeAdminDb(db);
    }
    return { subscriber: existing, alreadySubscribed: true };
  }

  const subscriber: NewsletterSubscriber = {
    id: generateId("sub"),
    email: cleanEmail,
    source: input.source || "footer-newsletter",
    brevoListId: listId,
    brevoListName: listName,
    brevoSynced: Boolean(input.brevoSynced),
    subscribedAt: new Date().toISOString(),
  };

  db.newsletterSubscribers.unshift(subscriber);
  await writeAdminDb(db);
  return { subscriber, alreadySubscribed: false };
}
