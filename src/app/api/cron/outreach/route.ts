import { NextRequest, NextResponse } from "next/server";
import { readAdminDb } from "@/lib/admin-store";
import { runOutreachBatch } from "@/lib/outreach-runner";

export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

  // Run safe automated follow-up + outreach batch within Vercel timeout window
  const result = await runOutreachBatch({
    mode: "auto",
    batchSize: 25,
  });

  return NextResponse.json({
    ok: true,
    ranAt: new Date().toISOString(),
    ...result,
  });
}
