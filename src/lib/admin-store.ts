import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import zlib from "zlib";
import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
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
  /** Locks Day 3/7/15 follow-ups to the exact same sender who sent Email 1 for natural 1-to-1 threading */
  assignedSenderEmail?: string;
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
  "fazz@katelladigital.com",
  "sabib@katelladigital.com",
  "connect@katelladigital.com",
  "team@katelladigital.com",
] as const;

export const SENDER_DISPLAY_NAMES: Record<string, string> = {
  "fazz@katelladigital.com": "Fazz | Katella Digital",
  "sabib@katelladigital.com": "Sabib | Katella Digital",
  "team@katelladigital.com": "Team | Katella Digital",
  "connect@katelladigital.com": "Katella Digital",
  "info@katelladigital.com": "Katella Digital",
};

export interface OutreachSettings {
  dailyLimit: number;
  brevoDailyLimit: number;
  resendDailyLimit: number;
  /** Daily cap for Stage 0 -> Email 1 (new outreach). Default 250. */
  dailyNewLimit: number;
  /** Daily cap for Stage 1..3 -> Follow-ups. Default 150. */
  dailyFollowUpLimit: number;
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

export interface DailySplitUsage {
  newSent: number;
  followUpSent: number;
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
  dailySplitCounts: Record<string, DailySplitUsage>;
  logs: OutreachSendLog[];
}

export interface IntegrationStatus {
  storageMode: "mysql" | "upstash-redis" | "local-file";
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
      label: "Email 1 — $1,000 Growth Pilot Intro (Day 0 · Manual)",
      delayDays: 0,
      subject: "Quick idea for {{business_name}} in {{city}}",
      headline: "A practical growth pilot for {{business_name}}",
      body: `Hi {{first_name}},

I was looking at {{business_name}} and wanted to share a quick note.

At Katella Digital, we work specifically with home remodeling and trade contractors. Instead of locking you into a long-term agreement right away, we built a $1,000/month Growth Pilot so you can test our work firsthand.

The pilot covers Local SEO & Google Maps visibility, ongoing website maintenance, and social media management — with clear monthly reporting before we ever discuss a 1-year brand partnership.

Would you be open to a brief 15-minute strategy call this week to see how it could fit {{business_name}}?`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 2,
      label: "Follow-up #1 — Pilot Visibility & Local Leads (Day 3 · Auto)",
      delayDays: 3,
      subject: "Re: Quick idea for {{business_name}} in {{city}}",
      headline: "How our $1,000 Pilot works for {{business_name}}",
      body: `Hi {{first_name}},

Following up briefly in case my last message was buried during a busy week on job sites.

Most contractors we speak with in {{city}} already have a website, yet still lose estimate requests because their Google Business Profile, local search pages, and social channels are not working together.

Our $1,000/month Growth Pilot puts all three under one roof with transparent call and lead tracking, so you can evaluate real results after month one.

Happy to walk through a quick visibility review for {{business_name}} at no cost — would a short call this week work?`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 3,
      label: "Follow-up #2 — Pilot + Paid Ads or Launch Option (Day 7 · Auto)",
      delayDays: 4,
      subject: "Another option for {{business_name}}",
      headline: "Flexible growth paths for {{business_name}}",
      body: `Hi {{first_name}},

Depending on where {{business_name}} is focused right now, we keep things simple:

1. Growth Pilot ($1,000/mo) — SEO, website maintenance, and social media management for contractors with an existing site.
2. Scale Plan ($2,500/mo) — Adds Google Search Ads and Meta lead campaigns for faster booked estimates.
3. Launch Plan ($1,250/mo) — A full conversion-ready website build plus local SEO if you are starting fresh.

Every month includes clear performance reporting and a 3-month growth review. Open to a quick chat next week to see which path fits {{business_name}} best?`,
      ctaText: "",
      ctaUrl: "",
    },
    {
      step: 4,
      label: "Follow-up #3 — Closing the Loop (Day 15 · Auto)",
      delayDays: 8,
      subject: "Closing the loop for {{business_name}}",
      headline: "Leaving the door open for {{business_name}}",
      body: `Hi {{first_name}},

I have not heard back, so I will keep this brief and avoid filling up your inbox.

Whenever strengthening {{business_name}} on Google Search, Google Maps, social media, or paid ads becomes a priority, feel free to reply here or visit katelladigital.com anytime. We would be glad to share a complimentary visibility review and discuss the $1,000 Growth Pilot whenever the timing is right.

Wishing you and the {{business_name}} team a productive month ahead.`,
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
    dailyNewLimit: 200,
    dailyFollowUpLimit: 150,
    sendProvider: "auto",
    senderName: process.env.SENDER_NAME || "Katella Digital",
    senderEmail: DEFAULT_CAMPAIGN_SENDERS[0],
    campaignSenderEmails: [...DEFAULT_CAMPAIGN_SENDERS],
    replyToEmail: process.env.CONTACT_EMAIL || "info@katelladigital.com",
    autoFollowUpEnabled: true,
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
    dailySplitCounts: {},
    logs: [],
  };
}

function getMysqlDatabaseUrl(): string {
  return (process.env.DATABASE_URL || "").trim();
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
  const storageMode = getMysqlDatabaseUrl()
    ? "mysql"
    : getRedisCredentials()
      ? "upstash-redis"
      : "local-file";
  return {
    storageMode,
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
    rawPool.some((e) => e.endsWith("@katella.digital")) ||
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
        (t.subject === "Quick question for {{business_name}}" ||
          (typeof t?.headline === "string" &&
            (t.headline.includes("Spotted a quick growth opportunity") ||
              t.headline.includes("A quick growth idea for"))))
    );

  const rawReplyTo = rawSettings?.replyToEmail?.trim().toLowerCase();
  const migratedReplyTo =
    rawReplyTo && rawReplyTo.endsWith("@katella.digital")
      ? rawReplyTo.replace(/@katella\.digital$/, "@katelladigital.com")
      : rawSettings?.replyToEmail;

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
      replyToEmail: migratedReplyTo || base.settings.replyToEmail,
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
    dailySplitCounts:
      raw.dailySplitCounts && typeof raw.dailySplitCounts === "object"
        ? raw.dailySplitCounts
        : {},
    logs: Array.isArray(raw.logs) ? raw.logs : [],
  };
}

function encodeCompressedPayload(json: string): string {
  return "gz:" + zlib.gzipSync(Buffer.from(json, "utf8")).toString("base64");
}

function decodeCompressedPayload(raw: string): string {
  if (raw.startsWith("gz:")) {
    return zlib
      .gunzipSync(Buffer.from(raw.slice(3), "base64"))
      .toString("utf8");
  }
  return raw;
}

const globalForMysql = globalThis as typeof globalThis & {
  __katellaMysqlPool?: Pool;
  __katellaMysqlPoolUrl?: string;
  __katellaMysqlTableReady?: boolean;
};

function getMysqlPool(databaseUrl: string): Pool {
  if (
    !globalForMysql.__katellaMysqlPool ||
    globalForMysql.__katellaMysqlPoolUrl !== databaseUrl
  ) {
    globalForMysql.__katellaMysqlPool = mysql.createPool(databaseUrl);
    globalForMysql.__katellaMysqlPoolUrl = databaseUrl;
    globalForMysql.__katellaMysqlTableReady = false;
  }
  return globalForMysql.__katellaMysqlPool;
}

async function ensureMysqlTable(pool: Pool): Promise<void> {
  if (globalForMysql.__katellaMysqlTableReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS katella_admin_store (
      id VARCHAR(64) NOT NULL PRIMARY KEY,
      payload MEDIUMTEXT NOT NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
  globalForMysql.__katellaMysqlTableReady = true;
}

async function writeToMysql(pool: Pool, serialized: string): Promise<void> {
  await ensureMysqlTable(pool);
  const compressed = encodeCompressedPayload(serialized);
  await pool.query(
    `INSERT INTO katella_admin_store (id, payload)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE payload = VALUES(payload), updated_at = CURRENT_TIMESTAMP`,
    [REDIS_DB_KEY, compressed]
  );
}

async function readFromRedis(redis: {
  url: string;
  token: string;
}): Promise<AdminDatabase | null> {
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
        const decoded = decodeCompressedPayload(json.result);
        return hydrateDb(JSON.parse(decoded) as Partial<AdminDatabase>);
      }
    }
    return null;
  } catch (err) {
    console.error("Upstash Redis read error:", err);
    return null;
  }
}

export async function readAdminDb(): Promise<AdminDatabase> {
  const databaseUrl = getMysqlDatabaseUrl();
  if (databaseUrl) {
    try {
      const pool = getMysqlPool(databaseUrl);
      await ensureMysqlTable(pool);
      const [rows] = await pool.query<RowDataPacket[]>(
        "SELECT payload FROM katella_admin_store WHERE id = ? LIMIT 1",
        [REDIS_DB_KEY]
      );
      if (rows.length > 0 && typeof rows[0]?.payload === "string") {
        const decoded = decodeCompressedPayload(rows[0].payload);
        return hydrateDb(JSON.parse(decoded) as Partial<AdminDatabase>);
      }

      // First-time auto-migration: if MySQL is empty and Upstash Redis has existing data, copy it over once.
      const redis = getRedisCredentials();
      if (redis) {
        const existingFromRedis = await readFromRedis(redis);
        if (existingFromRedis) {
          await writeToMysql(pool, JSON.stringify(existingFromRedis));
          return existingFromRedis;
        }
      }
      return createEmptyDb();
    } catch (err) {
      console.error("MySQL read error:", err);
      const redis = getRedisCredentials();
      if (redis) {
        const fallback = await readFromRedis(redis);
        if (fallback) return fallback;
      }
      return createEmptyDb();
    }
  }

  const redis = getRedisCredentials();
  if (redis) {
    return (await readFromRedis(redis)) ?? createEmptyDb();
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

  const databaseUrl = getMysqlDatabaseUrl();
  if (databaseUrl) {
    const pool = getMysqlPool(databaseUrl);
    await writeToMysql(pool, serialized);
    return;
  }

  const redis = getRedisCredentials();
  if (redis) {
    const compressed = encodeCompressedPayload(serialized);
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
