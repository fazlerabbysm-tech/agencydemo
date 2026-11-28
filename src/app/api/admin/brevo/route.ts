import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readAdminDb, writeAdminDb } from "@/lib/admin-store";
import { fetchBrevoLists } from "@/lib/email-engine";
import { countOutreachStats, syncBrevoListIntoDb } from "@/lib/outreach-runner";

export const maxDuration = 60;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await fetchBrevoLists();
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      listId?: number;
      listName?: string;
    };
    const listId = Number(body.listId);
    if (!Number.isFinite(listId) || listId <= 0) {
      return NextResponse.json(
        { error: "Valid Brevo listId is required." },
        { status: 400 }
      );
    }

    const db = await readAdminDb();
    const syncRes = await syncBrevoListIntoDb(db, listId, body.listName);
    if (!syncRes.ok) {
      return NextResponse.json(
        { error: syncRes.error || "Failed to fetch Brevo contacts." },
        { status: 502 }
      );
    }

    await writeAdminDb(db);

    return NextResponse.json({
      success: true,
      fetched: syncRes.fetched,
      added: syncRes.added,
      updated: syncRes.updated,
      totalProspects: db.prospects.length,
      prospects: db.prospects,
      stats: countOutreachStats(db),
      settings: db.settings,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Brevo synchronization failed.",
      },
      { status: 500 }
    );
  }
}
