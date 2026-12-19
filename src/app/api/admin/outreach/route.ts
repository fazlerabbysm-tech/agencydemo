import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  generateId,
  getDefaultTemplates,
  getIntegrationStatus,
  getTodayKey,
  readAdminDb,
  writeAdminDb,
  type DailyProviderUsage,
  type EmailTemplateStep,
  type OutreachProspect,
  type OutreachSendLog,
  type OutreachSettings,
  type ProspectStatus,
  type SendProviderMode,
} from "@/lib/admin-store";
import {
  renderPersonalizedEmail,
  resolveCampaignSenderEmail,
  sendOutreachEmail,
} from "@/lib/email-engine";
import {
  countOutreachStats,
  runOutreachBatch,
  type BatchMode,
} from "@/lib/outreach-runner";

export const maxDuration = 60;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readAdminDb();
  const stats = countOutreachStats(db);

  return NextResponse.json({
    stats,
    prospects: db.prospects,
    templates: db.templates,
    settings: db.settings,
    logs: db.logs.slice(0, 200),
    integrations: getIntegrationStatus(),
  });
}

type OutreachActionPayload =
  | {
      action: "add_prospect";
      prospect: {
        email: string;
        firstName?: string;
        businessName?: string;
        businessType?: string;
        problem?: string;
        city?: string;
        website?: string;
      };
    }
  | {
      action: "import_prospects";
      rows: Array<{
        email: string;
        firstName?: string;
        businessName?: string;
        businessType?: string;
        problem?: string;
        city?: string;
        website?: string;
      }>;
    }
  | {
      action: "update_prospect";
      id: string;
      status?: ProspectStatus;
      stage?: 0 | 1 | 2 | 3 | 4;
      firstName?: string;
      businessName?: string;
      businessType?: string;
      problem?: string;
      city?: string;
    }
  | {
      action: "delete_prospect";
      id: string;
    }
  | {
      action: "save_templates";
      templates: EmailTemplateStep[];
    }
  | {
      action: "reset_templates";
    }
  | {
      action: "save_settings";
      settings: Partial<OutreachSettings>;
    }
  | {
      action: "preview_email";
      step: 1 | 2 | 3 | 4;
      templateOverride?: EmailTemplateStep;
      prospectId?: string;
    }
  | {
      action: "send_test";
      toEmail: string;
      step: 1 | 2 | 3 | 4;
      templateOverride?: EmailTemplateStep;
      prospectId?: string;
    }
  | {
      action: "send_batch";
      mode?: BatchMode;
      batchSize?: number;
    }
  | {
      action: "send_manual";
      toEmail: string;
      toName?: string;
      businessName?: string;
      mode?: "template" | "custom";
      step?: 1 | 2 | 3 | 4;
      subject?: string;
      headline?: string;
      body?: string;
      ctaText?: string;
      ctaUrl?: string;
      provider?: SendProviderMode;
      fromEmail?: string;
    }
  | {
      action: "send_single_prospect";
      prospectId: string;
      stepOverride?: 1 | 2 | 3 | 4;
      expectedStage?: number;
      provider?: SendProviderMode;
    }
  | {
      action: "send_selected_chunk";
      prospectIds: string[];
      mode?: "initial_only" | "due_followups" | "any";
      provider?: SendProviderMode;
    };

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await req.json()) as OutreachActionPayload;

    if (payload.action === "send_batch") {
      const result = await runOutreachBatch({
        mode: payload.mode || "auto",
        batchSize: payload.batchSize || 15,
      });
      return NextResponse.json({ success: true, ...result });
    }

    const db = await readAdminDb();

    if (payload.action === "add_prospect") {
      const email = String(payload.prospect?.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return NextResponse.json(
          { error: "A valid email address is required." },
          { status: 400 }
        );
      }
      if (db.prospects.some((p) => p.email.toLowerCase() === email)) {
        return NextResponse.json(
          { error: "This email is already in your outreach list." },
          { status: 409 }
        );
      }

      const newProspect: OutreachProspect = {
        id: generateId("pr"),
        email,
        firstName: (payload.prospect.firstName || "").trim(),
        businessName: (payload.prospect.businessName || "").trim(),
        businessType: (payload.prospect.businessType || "").trim(),
        problem: (payload.prospect.problem || "").trim(),
        city: (payload.prospect.city || "").trim(),
        website: (payload.prospect.website || "").trim(),
        stage: 0,
        status: "active",
        createdAt: new Date().toISOString(),
      };
      db.prospects.unshift(newProspect);
      await writeAdminDb(db);
      return NextResponse.json({ success: true, prospect: newProspect });
    }

    if (payload.action === "import_prospects") {
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      const existingSet = new Set(db.prospects.map((p) => p.email.toLowerCase()));
      let added = 0;
      const now = new Date().toISOString();

      for (const row of rows) {
        const email = String(row.email || "").trim().toLowerCase();
        if (!email || !email.includes("@") || existingSet.has(email)) continue;
        existingSet.add(email);
        db.prospects.push({
          id: generateId("pr"),
          email,
          firstName: (row.firstName || "").trim(),
          businessName: (row.businessName || "").trim(),
          businessType: (row.businessType || "").trim(),
          problem: (row.problem || "").trim(),
          city: (row.city || "").trim(),
          website: (row.website || "").trim(),
          stage: 0,
          status: "active",
          createdAt: now,
        });
        added++;
      }

      await writeAdminDb(db);
      return NextResponse.json({
        success: true,
        added,
        total: db.prospects.length,
      });
    }

    if (payload.action === "update_prospect") {
      const target = db.prospects.find((p) => p.id === payload.id);
      if (!target) {
        return NextResponse.json(
          { error: "Prospect not found." },
          { status: 404 }
        );
      }
      if (payload.status) {
        target.status = payload.status;
        if (payload.status === "replied" || payload.status === "unsubscribed") {
          target.nextFollowUpAt = undefined;
        }
      }
      if (typeof payload.stage === "number") {
        target.stage = payload.stage;
        if (payload.stage === 0) {
          target.nextFollowUpAt = undefined;
          target.status = "active";
        }
      }
      if (typeof payload.firstName === "string")
        target.firstName = payload.firstName.trim();
      if (typeof payload.businessName === "string")
        target.businessName = payload.businessName.trim();
      if (typeof payload.businessType === "string")
        target.businessType = payload.businessType.trim();
      if (typeof payload.problem === "string")
        target.problem = payload.problem.trim();
      if (typeof payload.city === "string") target.city = payload.city.trim();

      await writeAdminDb(db);
      return NextResponse.json({ success: true, prospect: target });
    }

    if (payload.action === "delete_prospect") {
      db.prospects = db.prospects.filter((p) => p.id !== payload.id);
      await writeAdminDb(db);
      return NextResponse.json({ success: true });
    }

    if (payload.action === "save_templates") {
      if (!Array.isArray(payload.templates) || payload.templates.length !== 4) {
        return NextResponse.json(
          { error: "All 4 sequence templates are required." },
          { status: 400 }
        );
      }
      db.templates = payload.templates.map((t, i) => ({
        step: (i + 1) as 1 | 2 | 3 | 4,
        label: String(t.label || `Step ${i + 1}`),
        delayDays: i === 0 ? 0 : Math.max(1, Number(t.delayDays) || 3),
        subject: String(t.subject || ""),
        headline: String(t.headline || ""),
        body: String(t.body || ""),
        ctaText: String(t.ctaText || "Schedule a Call"),
        ctaUrl: String(t.ctaUrl || "https://katelladigital.com/contact"),
      }));
      await writeAdminDb(db);
      return NextResponse.json({ success: true, templates: db.templates });
    }

    if (payload.action === "reset_templates") {
      db.templates = getDefaultTemplates();
      await writeAdminDb(db);
      return NextResponse.json({ success: true, templates: db.templates });
    }

    if (payload.action === "save_settings") {
      const s = payload.settings || {};
      const brevoLimit =
        typeof s.brevoDailyLimit === "number"
          ? Math.min(Math.max(0, Math.round(s.brevoDailyLimit)), 5000)
          : db.settings.brevoDailyLimit;
      const resendLimit =
        typeof s.resendDailyLimit === "number"
          ? Math.min(Math.max(0, Math.round(s.resendDailyLimit)), 5000)
          : db.settings.resendDailyLimit;
      const nextProvider =
        s.sendProvider === "auto" ||
        s.sendProvider === "brevo" ||
        s.sendProvider === "resend"
          ? s.sendProvider
          : db.settings.sendProvider;

      const nextPool = Array.isArray(s.campaignSenderEmails)
        ? s.campaignSenderEmails
            .map((e) => String(e).trim().toLowerCase())
            .filter((e) => e.includes("@"))
        : db.settings.campaignSenderEmails;

      const dailyNewLimit =
        typeof s.dailyNewLimit === "number"
          ? Math.min(Math.max(0, Math.round(s.dailyNewLimit)), 5000)
          : db.settings.dailyNewLimit ?? 250;
      const dailyFollowUpLimit =
        typeof s.dailyFollowUpLimit === "number"
          ? Math.min(Math.max(0, Math.round(s.dailyFollowUpLimit)), 5000)
          : db.settings.dailyFollowUpLimit ?? 150;

      db.settings = {
        ...db.settings,
        brevoDailyLimit: brevoLimit,
        resendDailyLimit: resendLimit,
        dailyNewLimit,
        dailyFollowUpLimit,
        dailyLimit:
          nextProvider === "auto"
            ? Math.max(1, brevoLimit + resendLimit)
            : typeof s.dailyLimit === "number"
              ? Math.min(Math.max(1, Math.round(s.dailyLimit)), 5000)
              : db.settings.dailyLimit,
        sendProvider: nextProvider,
        senderName:
          typeof s.senderName === "string" && s.senderName.trim()
            ? s.senderName.trim()
            : db.settings.senderName,
        senderEmail:
          nextPool[0] ||
          (typeof s.senderEmail === "string" && s.senderEmail.trim()
            ? s.senderEmail.trim()
            : db.settings.senderEmail),
        campaignSenderEmails:
          nextPool.length > 0 ? nextPool : db.settings.campaignSenderEmails,
        replyToEmail:
          typeof s.replyToEmail === "string" && s.replyToEmail.trim()
            ? s.replyToEmail.trim()
            : db.settings.replyToEmail,
        autoFollowUpEnabled:
          typeof s.autoFollowUpEnabled === "boolean"
            ? s.autoFollowUpEnabled
            : db.settings.autoFollowUpEnabled,
      };
      await writeAdminDb(db);
      return NextResponse.json({ success: true, settings: db.settings });
    }

    if (payload.action === "preview_email" || payload.action === "send_test") {
      const template =
        payload.templateOverride ||
        db.templates.find((t) => t.step === payload.step) ||
        db.templates[0];

      const sampleProspect =
        (payload.prospectId &&
          db.prospects.find((p) => p.id === payload.prospectId)) ||
        db.prospects[0] || {
          email: "owner@apexdentaloc.com",
          firstName: "David",
          businessName: "Apex Dental Group",
          businessType: "Cosmetic Dental Clinic",
          problem:
            "ranking on page 2 of Google Maps and missing an instant booking funnel on mobile",
          city: "Anaheim, CA",
          website: "apexdentaloc.com",
        };

      const rendered = renderPersonalizedEmail(
        template,
        sampleProspect,
        db.settings
      );

      if (payload.action === "preview_email") {
        return NextResponse.json({
          success: true,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          sampleBusiness: sampleProspect.businessName,
        });
      }

      const toEmail = String(payload.toEmail || "").trim();
      if (!toEmail || !toEmail.includes("@")) {
        return NextResponse.json(
          { error: "Enter a valid destination email for the test send." },
          { status: 400 }
        );
      }

      const sendRes = await sendOutreachEmail({
        to: toEmail,
        toName: "Test Preview",
        subject: `[TEST] ${rendered.subject}`,
        html: rendered.html,
        text: rendered.text,
        settings: db.settings,
      });

      return NextResponse.json({
        success: sendRes.ok,
        provider: sendRes.provider,
        fromEmail: sendRes.fromEmail,
        error: sendRes.error,
      });
    }

    if (payload.action === "send_manual") {
      const toEmail = String(payload.toEmail || "").trim().toLowerCase();
      if (!toEmail || !toEmail.includes("@")) {
        return NextResponse.json(
          { error: "Please enter a valid recipient email address." },
          { status: 400 }
        );
      }

      const mode = payload.mode === "custom" ? "custom" : "template";
      const step = (
        payload.step && [1, 2, 3, 4].includes(payload.step) ? payload.step : 1
      ) as 1 | 2 | 3 | 4;

      const template: EmailTemplateStep =
        mode === "custom"
          ? {
              step: 1,
              label: "Manual Custom Email",
              delayDays: 0,
              subject:
                String(payload.subject || "").trim() ||
                "Quick note from Katella Digital",
              headline:
                String(payload.headline || "").trim() ||
                String(payload.subject || "").trim() ||
                "A quick note from Katella Digital",
              body:
                String(payload.body || "").trim() ||
                "Hi {{first_name}},\n\nTesting direct email delivery from Katella Digital.",
              ctaText:
                String(payload.ctaText || "").trim() || "Visit Katella Digital",
              ctaUrl:
                String(payload.ctaUrl || "").trim() ||
                "https://katelladigital.com/contact",
            }
          : db.templates.find((t) => t.step === step) || db.templates[0];

      const manualProspect = {
        email: toEmail,
        firstName: String(payload.toName || "").trim(),
        businessName:
          String(payload.businessName || "").trim() ||
          String(payload.toName || "").trim() ||
          "your business",
        businessType: db.settings.activeBrevoListName || "local service",
        problem:
          "capturing more high-intent local search and website leads consistently",
        city: "California",
        website: "",
      };

      const effectiveSettings: OutreachSettings = {
        ...db.settings,
        ...(payload.provider &&
        ["auto", "brevo", "resend"].includes(payload.provider)
          ? { sendProvider: payload.provider }
          : {}),
      };

      const todayKey = getTodayKey();
      const todayUsage: DailyProviderUsage = db.dailyProviderCounts[
        todayKey
      ] || { brevo: 0, resend: 0 };
      db.dailyProviderCounts[todayKey] = todayUsage;

      const rendered = renderPersonalizedEmail(
        template,
        manualProspect,
        effectiveSettings
      );

      const sendRes = await sendOutreachEmail({
        to: toEmail,
        toName: manualProspect.firstName || manualProspect.businessName,
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
        settings: effectiveSettings,
        todayUsage,
        explicitFromEmail: payload.fromEmail?.trim() || undefined,
      });

      const sentAt = new Date().toISOString();
      const logEntry: OutreachSendLog = {
        id: generateId("log"),
        prospectId: "manual",
        prospectEmail: toEmail,
        businessName:
          String(payload.businessName || "").trim() || "Manual Email",
        step,
        subject: rendered.subject,
        provider: sendRes.provider,
        senderEmail: sendRes.fromEmail,
        status: sendRes.ok
          ? sendRes.provider === "dry-run"
            ? "dry-run"
            : "sent"
          : "failed",
        error: sendRes.error,
        sentAt,
      };
      db.logs.unshift(logEntry);

      if (sendRes.ok && sendRes.provider !== "dry-run") {
        if (sendRes.provider === "brevo") todayUsage.brevo++;
        if (sendRes.provider === "resend") todayUsage.resend++;
        db.dailyCounts[todayKey] = (db.dailyCounts[todayKey] || 0) + 1;
      }

      await writeAdminDb(db);

      return NextResponse.json({
        success: sendRes.ok,
        provider: sendRes.provider,
        subject: rendered.subject,
        fromEmail: sendRes.fromEmail,
        error: sendRes.error,
        log: logEntry,
        stats: countOutreachStats(db),
      });
    }

    if (payload.action === "send_single_prospect") {
      const prospect = db.prospects.find((p) => p.id === payload.prospectId);
      if (!prospect) {
        return NextResponse.json(
          { error: "Prospect not found." },
          { status: 404 }
        );
      }

      if (prospect.status === "unsubscribed") {
        return NextResponse.json(
          { error: "This contact has unsubscribed and cannot be emailed." },
          { status: 400 }
        );
      }

      if (
        typeof payload.expectedStage === "number" &&
        prospect.stage !== payload.expectedStage
      ) {
        return NextResponse.json(
          {
            error:
              prospect.stage >= 1
                ? "Email 1 was already sent to this contact — moved to Auto Follow-up Queue."
                : "Contact stage already changed. Please refresh.",
            prospect,
          },
          { status: 409 }
        );
      }

      const nextStep = (
        payload.stepOverride && [1, 2, 3, 4].includes(payload.stepOverride)
          ? payload.stepOverride
          : Math.min(4, prospect.stage + 1)
      ) as 1 | 2 | 3 | 4;

      const template =
        db.templates.find((t) => t.step === nextStep) || db.templates[0];
      if (!template) {
        return NextResponse.json(
          { error: "Email template not found." },
          { status: 500 }
        );
      }

      const effectiveSettings: OutreachSettings = {
        ...db.settings,
        ...(payload.provider &&
        ["auto", "brevo", "resend"].includes(payload.provider)
          ? { sendProvider: payload.provider }
          : {}),
      };

      const todayKey = getTodayKey();
      const todayUsage: DailyProviderUsage = db.dailyProviderCounts[
        todayKey
      ] || { brevo: 0, resend: 0 };
      db.dailyProviderCounts[todayKey] = todayUsage;

      const chosenFromEmail = resolveCampaignSenderEmail(
        effectiveSettings,
        todayUsage,
        prospect.assignedSenderEmail
      );
      const rendered = renderPersonalizedEmail(
        template,
        prospect,
        effectiveSettings,
        chosenFromEmail
      );
      const sendRes = await sendOutreachEmail({
        to: prospect.email,
        toName: prospect.firstName || prospect.businessName,
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
        settings: effectiveSettings,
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
        provider: sendRes.provider,
        senderEmail: sendRes.fromEmail,
        status: sendRes.ok
          ? sendRes.provider === "dry-run"
            ? "dry-run"
            : "sent"
          : "failed",
        error: sendRes.error,
        sentAt,
      };
      db.logs.unshift(logEntry);

      if (sendRes.ok) {
        if (sendRes.provider === "brevo") todayUsage.brevo++;
        if (sendRes.provider === "resend") todayUsage.resend++;
        db.dailyCounts[todayKey] = (db.dailyCounts[todayKey] || 0) + 1;

        if (!prospect.assignedSenderEmail) {
          prospect.assignedSenderEmail = sendRes.fromEmail;
        }
        prospect.stage = nextStep;
        prospect.lastSentAt = sentAt;
        prospect.lastError = undefined;

        if (nextStep >= 4) {
          prospect.status = "completed";
          prospect.nextFollowUpAt = undefined;
        } else {
          prospect.status = "active";
          const followingTemplate = db.templates.find(
            (t) => t.step === ((nextStep + 1) as 2 | 3 | 4)
          );
          const delayDays = Math.max(1, followingTemplate?.delayDays ?? 3);
          prospect.nextFollowUpAt = new Date(
            Date.now() + delayDays * 24 * 60 * 60 * 1000
          ).toISOString();
        }
      } else {
        prospect.lastError = sendRes.error;
      }

      await writeAdminDb(db);

      return NextResponse.json({
        success: sendRes.ok,
        provider: sendRes.provider,
        fromEmail: sendRes.fromEmail,
        step: nextStep,
        error: sendRes.error,
        prospect,
        log: logEntry,
        stats: countOutreachStats(db),
      });
    }

    if (payload.action === "send_selected_chunk") {
      const ids = Array.isArray(payload.prospectIds)
        ? payload.prospectIds.slice(0, 10)
        : [];
      if (ids.length === 0) {
        return NextResponse.json(
          { error: "No prospects selected." },
          { status: 400 }
        );
      }

      const effectiveSettings: OutreachSettings = {
        ...db.settings,
        ...(payload.provider &&
        ["auto", "brevo", "resend"].includes(payload.provider)
          ? { sendProvider: payload.provider }
          : {}),
      };

      const todayKey = getTodayKey();
      const todayUsage: DailyProviderUsage = db.dailyProviderCounts[
        todayKey
      ] || { brevo: 0, resend: 0 };
      db.dailyProviderCounts[todayKey] = todayUsage;

      const updatedProspects: OutreachProspect[] = [];
      const chunkLogs: OutreachSendLog[] = [];
      let sent = 0;
      let failed = 0;
      let skipped = 0;

      const chunkMode = payload.mode || "any";
      const nowMs = Date.now();
      const brevoCap = Math.max(0, effectiveSettings.brevoDailyLimit ?? 300);
      const resendCap = Math.max(0, effectiveSettings.resendDailyLimit ?? 100);
      const dailyLimit = Math.max(
        1,
        effectiveSettings.sendProvider === "auto"
          ? brevoCap + resendCap
          : effectiveSettings.dailyLimit || 400
      );

      for (const pid of ids) {
        if ((db.dailyCounts[todayKey] || 0) >= dailyLimit) {
          skipped++;
          continue;
        }
        const prospect = db.prospects.find((p) => p.id === pid);
        if (
          !prospect ||
          prospect.status === "unsubscribed" ||
          prospect.status === "replied" ||
          prospect.stage >= 4
        ) {
          skipped++;
          continue;
        }
        if (chunkMode === "initial_only" && prospect.stage !== 0) {
          skipped++;
          continue;
        }
        if (
          chunkMode === "due_followups" &&
          (prospect.stage < 1 ||
            !prospect.nextFollowUpAt ||
            new Date(prospect.nextFollowUpAt).getTime() > nowMs)
        ) {
          skipped++;
          continue;
        }

        const nextStep = Math.min(4, prospect.stage + 1) as 1 | 2 | 3 | 4;
        const template =
          db.templates.find((t) => t.step === nextStep) || db.templates[0];
        if (!template) {
          skipped++;
          continue;
        }

        const chosenFromEmail = resolveCampaignSenderEmail(
          effectiveSettings,
          todayUsage,
          prospect.assignedSenderEmail
        );
        const rendered = renderPersonalizedEmail(
          template,
          prospect,
          effectiveSettings,
          chosenFromEmail
        );
        const sendRes = await sendOutreachEmail({
          to: prospect.email,
          toName: prospect.firstName || prospect.businessName,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
          settings: effectiveSettings,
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
          provider: sendRes.provider,
          senderEmail: sendRes.fromEmail,
          status: sendRes.ok
            ? sendRes.provider === "dry-run"
              ? "dry-run"
              : "sent"
            : "failed",
          error: sendRes.error,
          sentAt,
        };
        chunkLogs.push(logEntry);
        db.logs.unshift(logEntry);

        if (sendRes.ok) {
          sent++;
          if (sendRes.provider === "brevo") todayUsage.brevo++;
          if (sendRes.provider === "resend") todayUsage.resend++;
          db.dailyCounts[todayKey] = (db.dailyCounts[todayKey] || 0) + 1;

          if (!prospect.assignedSenderEmail) {
            prospect.assignedSenderEmail = sendRes.fromEmail;
          }
          prospect.stage = nextStep;
          prospect.lastSentAt = sentAt;
          prospect.lastError = undefined;

          if (nextStep >= 4) {
            prospect.status = "completed";
            prospect.nextFollowUpAt = undefined;
          } else {
            prospect.status = "active";
            const followingTemplate = db.templates.find(
              (t) => t.step === ((nextStep + 1) as 2 | 3 | 4)
            );
            const delayDays = Math.max(1, followingTemplate?.delayDays ?? 3);
            prospect.nextFollowUpAt = new Date(
              Date.now() + delayDays * 24 * 60 * 60 * 1000
            ).toISOString();
          }
        } else {
          failed++;
          prospect.lastError = sendRes.error;
        }

        updatedProspects.push(prospect);
      }

      await writeAdminDb(db);

      return NextResponse.json({
        success: true,
        sent,
        failed,
        skipped,
        updatedProspects,
        logs: chunkLogs,
        stats: countOutreachStats(db),
      });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Outreach request failed.",
      },
      { status: 500 }
    );
  }
}
