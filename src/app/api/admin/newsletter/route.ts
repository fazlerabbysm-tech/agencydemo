import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  BREVO_NEWSLETTER_LIST_ID,
  BREVO_NEWSLETTER_LIST_NAME,
  generateId,
  readAdminDb,
  writeAdminDb,
  type NewsletterSubscriber,
  type OutreachProspect,
} from "@/lib/admin-store";
import { fetchBrevoListContacts } from "@/lib/email-engine";

export const maxDuration = 60;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readAdminDb();
  return NextResponse.json({
    subscribers: db.newsletterSubscribers,
    listId: BREVO_NEWSLETTER_LIST_ID,
    listName: BREVO_NEWSLETTER_LIST_NAME,
  });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      action?: "sync_brevo" | "move_to_outreach";
      subscriberId?: string;
    };

    const db = await readAdminDb();

    if (body.action === "sync_brevo") {
      if (!process.env.BREVO_API_KEY) {
        return NextResponse.json(
          { error: "BREVO_API_KEY is not configured." },
          { status: 400 }
        );
      }
      const res = await fetchBrevoListContacts(BREVO_NEWSLETTER_LIST_ID);
      if (!res.ok) {
        return NextResponse.json(
          { error: res.error || "Failed to sync Brevo newsletter list." },
          { status: 502 }
        );
      }

      const existingByEmail = new Map(
        db.newsletterSubscribers.map((s) => [s.email.toLowerCase(), s])
      );
      let added = 0;
      const now = new Date().toISOString();

      for (const c of res.contacts) {
        const email = c.email.trim().toLowerCase();
        if (!email || !email.includes("@")) continue;
        const existing = existingByEmail.get(email);
        if (existing) {
          existing.brevoSynced = true;
          existing.brevoListId = BREVO_NEWSLETTER_LIST_ID;
          existing.brevoListName = BREVO_NEWSLETTER_LIST_NAME;
        } else {
          const created: NewsletterSubscriber = {
            id: generateId("sub"),
            email,
            source: "brevo-sync",
            brevoListId: BREVO_NEWSLETTER_LIST_ID,
            brevoListName: BREVO_NEWSLETTER_LIST_NAME,
            brevoSynced: true,
            subscribedAt: now,
          };
          db.newsletterSubscribers.unshift(created);
          existingByEmail.set(email, created);
          added++;
        }
      }

      await writeAdminDb(db);
      return NextResponse.json({
        success: true,
        fetched: res.contacts.length,
        added,
        subscribers: db.newsletterSubscribers,
      });
    }

    if (body.action === "move_to_outreach") {
      const targets = body.subscriberId
        ? db.newsletterSubscribers.filter((s) => s.id === body.subscriberId)
        : db.newsletterSubscribers;

      if (targets.length === 0) {
        return NextResponse.json(
          { error: "No subscribers found to add to outreach." },
          { status: 400 }
        );
      }

      const existingProspectEmails = new Set(
        db.prospects.map((p) => p.email.toLowerCase())
      );
      let added = 0;
      let skipped = 0;
      const now = new Date().toISOString();

      for (const sub of targets) {
        const email = sub.email.trim().toLowerCase();
        if (existingProspectEmails.has(email)) {
          skipped++;
          continue;
        }
        const localPart = email.split("@")[0] || "there";
        const friendlyFirst =
          localPart.charAt(0).toUpperCase() + localPart.slice(1);
        const created: OutreachProspect = {
          id: generateId("pr"),
          email,
          firstName: friendlyFirst,
          businessName: "",
          businessType: "Newsletter Subscriber",
          problem: "",
          city: "",
          website: "",
          brevoListId: BREVO_NEWSLETTER_LIST_ID,
          brevoListName: BREVO_NEWSLETTER_LIST_NAME,
          stage: 0,
          status: "active",
          createdAt: now,
        };
        db.prospects.unshift(created);
        existingProspectEmails.add(email);
        added++;
      }

      await writeAdminDb(db);
      return NextResponse.json({
        success: true,
        added,
        skipped,
        totalProspects: db.prospects.length,
      });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (error) {
    console.error("Admin newsletter action error:", error);
    return NextResponse.json(
      { error: "Newsletter action failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Subscriber ID required." }, { status: 400 });
  }
  const db = await readAdminDb();
  db.newsletterSubscribers = db.newsletterSubscribers.filter((s) => s.id !== id);
  await writeAdminDb(db);
  return NextResponse.json({
    success: true,
    subscribers: db.newsletterSubscribers,
  });
}
