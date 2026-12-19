import { NextRequest, NextResponse } from "next/server";
import { readAdminDb } from "@/lib/admin-store";
import {
  isUsBusinessOutreachWindow,
  runOutreachBatch,
} from "@/lib/outreach-runner";

export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const forceRun = req.nextUrl.searchParams.get("force") === "1";
  if (!forceRun) {
    const windowCheck = isUsBusinessOutreachWindow();
    if (!windowCheck.allowed) {
      return NextResponse.json({
        ok: true,
        skipped: true,
        reason: windowCheck.reason,
        ranAt: new Date().toISOString(),
      });
    }
  }

  // Strictly respect the dashboard Auto-Send toggle — never send automatically while paused
  const db = await readAdminDb();
  if (!db.settings.autoFollowUpEnabled) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Automated outreach & follow-up sending is currently paused.",
      ranAt: new Date().toISOString(),
    });
  }

  // Send automated Follow-ups #1/#2/#3 (up to dailyFollowUpLimit) + New Email 1 (up to dailyNewLimit).
  const startedAt = Date.now();
  const MAX_RUN_MS = 45_000;
  let totalSent = 0;
  let totalFailed = 0;
  let totalDryRun = 0;
  let chunks = 0;
  let lastResult = await runOutreachBatch({
    mode: "auto",
    batchSize: 15,
    autoSyncBrevo: false,
  });

  totalSent += lastResult.sent;
  totalFailed += lastResult.failed;
  totalDryRun += lastResult.dryRun;
  chunks++;

  while (
    lastResult.hasMoreDue &&
    lastResult.sent > 0 &&
    Date.now() - startedAt < MAX_RUN_MS
  ) {
    lastResult = await runOutreachBatch({
      mode: "auto",
      batchSize: 15,
      autoSyncBrevo: false,
    });
    totalSent += lastResult.sent;
    totalFailed += lastResult.failed;
    totalDryRun += lastResult.dryRun;
    chunks++;
  }

  return NextResponse.json({
    ok: true,
    ranAt: new Date().toISOString(),
    chunks,
    sent: totalSent,
    failed: totalFailed,
    dryRun: totalDryRun,
    sentToday: lastResult.sentToday,
    brevoSentToday: lastResult.brevoSentToday,
    resendSentToday: lastResult.resendSentToday,
    dailyLimit: lastResult.dailyLimit,
    remainingToday: lastResult.remainingToday,
    hasMoreDue: lastResult.hasMoreDue,
  });
}
