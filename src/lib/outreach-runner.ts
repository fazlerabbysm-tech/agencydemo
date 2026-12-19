import {
  generateId,
  getTodayKey,
  readAdminDb,
  writeAdminDb,
  type AdminDatabase,
  type DailyProviderUsage,
  type OutreachProspect,
  type OutreachSendLog,
} from "@/lib/admin-store";
import {
  fetchBrevoListContacts,
  renderPersonalizedEmail,
  resolveCampaignSenderEmail,
  sendOutreachEmail,
} from "@/lib/email-engine";

export type BatchMode = "auto" | "followups" | "new";

export interface BrevoSyncSummary {
  ok: boolean;
  fetched: number;
  added: number;
  updated: number;
  error?: string;
}

export interface BatchRunResult {
  sent: number;
  failed: number;
  dryRun: number;
  sentToday: number;
  brevoSentToday: number;
  resendSentToday: number;
  dailyLimit: number;
  remainingToday: number;
  hasMoreDue: boolean;
  autoSyncedAdded?: number;
  logs: OutreachSendLog[];
}

/**
 * Incrementally merges contacts from a Brevo list into the Admin DB.
 * Preserves existing sent/follow-up stages & unsubscribes while automatically adding newly added contacts.
 */
export async function syncBrevoListIntoDb(
  db: AdminDatabase,
  listId: number,
  listName?: string
): Promise<BrevoSyncSummary> {
  const synced = await fetchBrevoListContacts(listId);
  if (!synced.ok) {
    return {
      ok: false,
      fetched: 0,
      added: 0,
      updated: 0,
      error: synced.error || "Failed to fetch Brevo contacts.",
    };
  }

  const existingByEmail = new Map(
    db.prospects.map((p) => [p.email.toLowerCase(), p])
  );

  let added = 0;
  let updated = 0;
  const now = new Date().toISOString();
  const resolvedListName =
    listName || db.settings.activeBrevoListName || `Brevo List #${listId}`;
  const defaultBusinessType =
    listName && !/^brevo list #/i.test(listName) && !/newsletter/i.test(listName)
      ? listName.trim()
      : "";

  for (const c of synced.contacts) {
    const inferredType = c.businessType || defaultBusinessType;
    const existing = existingByEmail.get(c.email);
    if (existing) {
      let changed = false;
      if (!existing.firstName && c.firstName) {
        existing.firstName = c.firstName;
        changed = true;
      }
      if (!existing.businessName && c.businessName) {
        existing.businessName = c.businessName;
        changed = true;
      }
      if (!existing.businessType && inferredType) {
        existing.businessType = inferredType;
        changed = true;
      }
      if (!existing.problem && c.problem) {
        existing.problem = c.problem;
        changed = true;
      }
      if (!existing.city && c.city) {
        existing.city = c.city;
        changed = true;
      }
      if (!existing.website && c.website) {
        existing.website = c.website;
        changed = true;
      }
      if (changed) updated++;
    } else {
      const created: OutreachProspect = {
        id: generateId("pr"),
        email: c.email,
        firstName: c.firstName,
        businessName: c.businessName,
        businessType: inferredType,
        problem: c.problem,
        city: c.city,
        website: c.website,
        brevoListId: listId,
        brevoListName: resolvedListName,
        stage: 0,
        status: "active",
        createdAt: now,
      };
      db.prospects.push(created);
      existingByEmail.set(c.email, created);
      added++;
    }
  }

  db.settings.activeBrevoListId = listId;
  db.settings.activeBrevoListName = resolvedListName;

  return {
    ok: true,
    fetched: synced.contacts.length,
    added,
    updated,
  };
}

/**
 * Schedules the next follow-up for a US business weekday morning:
 * 14:30 UTC = 9:30 AM EST / 8:30 AM CST / 6:30 AM PST (Mon–Fri).
 */
export function computeUsBusinessFollowUpAt(
  delayDays: number,
  fromMs = Date.now()
): string {
  const target = new Date(fromMs + Math.max(1, delayDays) * 24 * 60 * 60 * 1000);
  target.setUTCHours(14, 30, 0, 0);
  const day = target.getUTCDay();
  if (day === 6) {
    target.setUTCDate(target.getUTCDate() + 2);
  } else if (day === 0) {
    target.setUTCDate(target.getUTCDate() + 1);
  }
  return target.toISOString();
}

/**
 * US Business Owner Inbox Window: Monday–Friday, 13:00–18:59 UTC
 * (8:00 AM–2:00 PM EST / 7:00 AM–1:00 PM CST / 5:00 AM–11:00 AM PST).
 */
export function isUsBusinessOutreachWindow(now = new Date()): {
  allowed: boolean;
  reason?: string;
} {
  const day = now.getUTCDay();
  if (day === 0 || day === 6) {
    return {
      allowed: false,
      reason: "Weekend paused (US business outreach runs Mon–Fri only).",
    };
  }
  const hour = now.getUTCHours();
  if (hour < 13 || hour >= 19) {
    return {
      allowed: false,
      reason:
        "Outside US business morning window (runs Mon–Fri 13:00–18:59 UTC / 8 AM–2 PM EST).",
    };
  }
  return { allowed: true };
}

export function isFollowUpDue(prospect: OutreachProspect, nowMs: number): boolean {
  if (prospect.status !== "active") return false;
  if (prospect.stage < 1 || prospect.stage >= 4) return false;
  if (!prospect.nextFollowUpAt) return false;
  return new Date(prospect.nextFollowUpAt).getTime() <= nowMs;
}

export function countOutreachStats(db: AdminDatabase, nowMs = Date.now()) {
  const todayKey = getTodayKey();
  const sentToday = db.dailyCounts[todayKey] || 0;
  const providerUsage: DailyProviderUsage = db.dailyProviderCounts[todayKey] || {
    brevo: 0,
    resend: 0,
  };
  const splitUsage = db.dailySplitCounts?.[todayKey] || {
    newSent: 0,
    followUpSent: 0,
  };
  const brevoDailyLimit = Math.max(0, db.settings.brevoDailyLimit ?? 300);
  const resendDailyLimit = Math.max(0, db.settings.resendDailyLimit ?? 100);
  const dailyNewLimit = Math.max(0, db.settings.dailyNewLimit ?? 200);
  const dailyFollowUpLimit = Math.max(0, db.settings.dailyFollowUpLimit ?? 150);
  const providerLimit = Math.max(
    1,
    db.settings.sendProvider === "auto"
      ? brevoDailyLimit + resendDailyLimit
      : db.settings.dailyLimit || 400
  );
  const dailyLimit = Math.max(
    1,
    Math.min(providerLimit, dailyNewLimit + dailyFollowUpLimit)
  );

  let queuedNew = 0;
  let dueFollowUps = 0;
  let activeInSequence = 0;
  let completed = 0;
  let replied = 0;
  let unsubscribed = 0;

  for (const p of db.prospects) {
    if (p.status === "replied") {
      replied++;
    } else if (p.status === "unsubscribed") {
      unsubscribed++;
    } else if (p.status === "completed" || p.stage >= 4) {
      completed++;
    } else if (p.status === "active") {
      if (p.stage === 0) {
        queuedNew++;
      } else {
        activeInSequence++;
        if (isFollowUpDue(p, nowMs)) {
          dueFollowUps++;
        }
      }
    }
  }

  return {
    todayKey,
    sentToday,
    brevoSentToday: providerUsage.brevo,
    resendSentToday: providerUsage.resend,
    newSentToday: splitUsage.newSent,
    followUpSentToday: splitUsage.followUpSent,
    brevoDailyLimit,
    resendDailyLimit,
    dailyNewLimit,
    dailyFollowUpLimit,
    dailyLimit,
    remainingToday: Math.max(0, dailyLimit - sentToday),
    queuedNew,
    dueFollowUps,
    activeInSequence,
    completed,
    replied,
    unsubscribed,
    totalProspects: db.prospects.length,
  };
}

export async function runOutreachBatch(options?: {
  mode?: BatchMode;
  batchSize?: number;
  autoSyncBrevo?: boolean;
}): Promise<BatchRunResult> {
  const mode: BatchMode = options?.mode || "auto";
  const requestedBatch = Math.min(Math.max(options?.batchSize || 15, 1), 25);

  const db = await readAdminDb();

  // Automatically pull newly added contacts from the active Brevo list as it grows
  let autoSyncedAdded = 0;
  if (
    options?.autoSyncBrevo !== false &&
    db.settings.activeBrevoListId &&
    process.env.BREVO_API_KEY
  ) {
    const syncRes = await syncBrevoListIntoDb(
      db,
      db.settings.activeBrevoListId,
      db.settings.activeBrevoListName
    );
    if (syncRes.ok) {
      autoSyncedAdded = syncRes.added;
    }
  }

  const todayKey = getTodayKey();
  const brevoCap = Math.max(0, db.settings.brevoDailyLimit ?? 300);
  const resendCap = Math.max(0, db.settings.resendDailyLimit ?? 100);
  const dailyNewCap = Math.max(0, db.settings.dailyNewLimit ?? 200);
  const dailyFollowUpCap = Math.max(0, db.settings.dailyFollowUpLimit ?? 150);
  const providerLimit = Math.max(
    1,
    db.settings.sendProvider === "auto"
      ? brevoCap + resendCap
      : db.settings.dailyLimit || 400
  );
  // Reserve headroom (e.g. 50/day out of 400) for transactional Contact Form & booking emails
  const dailyLimit = Math.max(
    1,
    Math.min(providerLimit, dailyNewCap + dailyFollowUpCap)
  );

  let sentToday = db.dailyCounts[todayKey] || 0;
  const todayUsage: DailyProviderUsage = db.dailyProviderCounts[todayKey] || {
    brevo: 0,
    resend: 0,
  };
  db.dailyProviderCounts[todayKey] = todayUsage;

  if (!db.dailySplitCounts) db.dailySplitCounts = {};
  const todaySplit = db.dailySplitCounts[todayKey] || {
    newSent: 0,
    followUpSent: 0,
  };
  db.dailySplitCounts[todayKey] = todaySplit;

  const remainingNewQuota = Math.max(0, dailyNewCap - todaySplit.newSent);
  const remainingFollowUpQuota = Math.max(
    0,
    dailyFollowUpCap - todaySplit.followUpSent
  );

  const remainingQuota = Math.max(0, dailyLimit - sentToday);

  if (remainingQuota === 0) {
    if (autoSyncedAdded > 0) await writeAdminDb(db);
    return {
      sent: 0,
      failed: 0,
      dryRun: 0,
      sentToday,
      brevoSentToday: todayUsage.brevo,
      resendSentToday: todayUsage.resend,
      dailyLimit,
      remainingToday: 0,
      hasMoreDue: false,
      autoSyncedAdded,
      logs: [],
    };
  }

  const nowMs = Date.now();
  // Strict FIFO serial ordering: whoever became due earliest (and was contacted earliest) goes first.
  // If daily quota runs out, remaining due follow-ups stay queued and are picked up first next day.
  const dueFollowUps = db.prospects
    .filter((p) => isFollowUpDue(p, nowMs))
    .sort((a, b) => {
      const aDue = a.nextFollowUpAt ? new Date(a.nextFollowUpAt).getTime() : 0;
      const bDue = b.nextFollowUpAt ? new Date(b.nextFollowUpAt).getTime() : 0;
      if (aDue !== bDue) return aDue - bDue;
      const aLast = a.lastSentAt ? new Date(a.lastSentAt).getTime() : 0;
      const bLast = b.lastSentAt ? new Date(b.lastSentAt).getTime() : 0;
      if (aLast !== bLast) return aLast - bLast;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

  const queuedNew = db.prospects
    .filter((p) => p.status === "active" && p.stage === 0)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

  let eligible: OutreachProspect[] = [];
  if (mode === "followups") {
    eligible = dueFollowUps.slice(0, remainingFollowUpQuota);
  } else if (mode === "new") {
    eligible = queuedNew.slice(0, remainingNewQuota);
  } else {
    const allowedFollowUps = db.settings.autoFollowUpEnabled
      ? dueFollowUps.slice(0, remainingFollowUpQuota)
      : [];
    const allowedNew = queuedNew.slice(0, remainingNewQuota);
    eligible = [...allowedFollowUps, ...allowedNew];
  }

  const countToSend = Math.min(requestedBatch, remainingQuota, eligible.length);
  const targets = eligible.slice(0, countToSend);

  let sent = 0;
  let failed = 0;
  let dryRun = 0;
  const runLogs: OutreachSendLog[] = [];

  for (const prospect of targets) {
    const nextStep = (prospect.stage + 1) as 1 | 2 | 3 | 4;
    const template =
      db.templates.find((t) => t.step === nextStep) || db.templates[0];
    if (!template) continue;

    const chosenFromEmail = resolveCampaignSenderEmail(
      db.settings,
      todayUsage,
      prospect.assignedSenderEmail
    );
    const rendered = renderPersonalizedEmail(
      template,
      prospect,
      db.settings,
      chosenFromEmail
    );
    const result = await sendOutreachEmail({
      to: prospect.email,
      toName: prospect.firstName || prospect.businessName,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      settings: db.settings,
      todayUsage,
      explicitFromEmail: chosenFromEmail,
    });

    const sentAt = new Date().toISOString();
    const logEntry: OutreachSendLog = {
      id: generateId("log"),
      prospectId: prospect.id,
      prospectEmail: prospect.email,
      businessName: prospect.businessName,
      step: nextStep,
      subject: rendered.subject,
      provider: result.provider,
      senderEmail: result.fromEmail,
      status: result.ok
        ? result.provider === "dry-run"
          ? "dry-run"
          : "sent"
        : "failed",
      error: result.error,
      sentAt,
    };

    runLogs.push(logEntry);
    db.logs.unshift(logEntry);

    if (result.ok) {
      sent++;
      if (result.provider === "dry-run") {
        dryRun++;
      } else if (result.provider === "brevo") {
        todayUsage.brevo++;
      } else if (result.provider === "resend") {
        todayUsage.resend++;
      }
      if (nextStep === 1) {
        todaySplit.newSent++;
      } else {
        todaySplit.followUpSent++;
      }
      sentToday++;
      db.dailyCounts[todayKey] = sentToday;

      if (!prospect.assignedSenderEmail) {
        prospect.assignedSenderEmail = result.fromEmail;
      }
      prospect.stage = nextStep;
      prospect.lastSentAt = sentAt;
      prospect.lastError = undefined;

      if (nextStep >= 4) {
        prospect.status = "completed";
        prospect.nextFollowUpAt = undefined;
      } else {
        const followingTemplate = db.templates.find(
          (t) => t.step === ((nextStep + 1) as 2 | 3 | 4)
        );
        const delayDays = Math.max(1, followingTemplate?.delayDays ?? 3);
        prospect.nextFollowUpAt = computeUsBusinessFollowUpAt(delayDays);
      }
    } else {
      failed++;
      prospect.lastError = result.error;
    }
  }

  await writeAdminDb(db);

  const remainingToday = Math.max(0, dailyLimit - sentToday);
  const stillEligible = eligible.length - targets.length;

  return {
    sent,
    failed,
    dryRun,
    sentToday,
    brevoSentToday: todayUsage.brevo,
    resendSentToday: todayUsage.resend,
    dailyLimit,
    remainingToday,
    hasMoreDue: remainingToday > 0 && stillEligible > 0,
    autoSyncedAdded,
    logs: runLogs,
  };
}
