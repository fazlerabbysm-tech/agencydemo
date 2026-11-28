import { NextRequest, NextResponse } from "next/server";
import {
  BREVO_NEWSLETTER_LIST_ID,
  BREVO_NEWSLETTER_LIST_NAME,
  recordNewsletterSubscriber,
} from "@/lib/admin-store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; source?: string };
    const cleanEmail = String(body.email || "")
      .trim()
      .toLowerCase();

    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const listId = BREVO_NEWSLETTER_LIST_ID;
    const listName = BREVO_NEWSLETTER_LIST_NAME;
    const brevoApiKey = process.env.BREVO_API_KEY;
    let brevoSynced = false;
    let brevoWarning: string | undefined;

    if (brevoApiKey) {
      try {
        const brevoRes = await fetch("https://api.brevo.com/v3/contacts", {
          method: "POST",
          headers: {
            "api-key": brevoApiKey,
            "content-type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify({
            email: cleanEmail,
            listIds: [listId],
            updateEnabled: true,
          }),
        });
        if (brevoRes.ok || brevoRes.status === 204 || brevoRes.status === 201) {
          brevoSynced = true;
        } else {
          const errText = await brevoRes.text();
          brevoWarning = `Brevo (${brevoRes.status}): ${errText.slice(0, 160)}`;
          console.error("Newsletter Brevo sync warning:", brevoWarning);
        }
      } catch (err) {
        brevoWarning = err instanceof Error ? err.message : "Brevo sync failed";
        console.error("Newsletter Brevo sync error:", brevoWarning);
      }
    }

    const { subscriber, alreadySubscribed } = await recordNewsletterSubscriber({
      email: cleanEmail,
      source: body.source || "footer-newsletter",
      brevoListId: listId,
      brevoListName: listName,
      brevoSynced,
    });

    return NextResponse.json({
      success: true,
      alreadySubscribed,
      brevoSynced,
      listId,
      listName,
      subscriber,
    });
  } catch (error) {
    console.error("Newsletter subscribe error:", error);
    return NextResponse.json(
      { success: false, error: "Subscription failed. Please try again." },
      { status: 500 }
    );
  }
}
