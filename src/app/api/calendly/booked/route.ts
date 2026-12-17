import { NextRequest, NextResponse } from "next/server";
import {
  BREVO_NEWSLETTER_LIST_ID,
  BREVO_NEWSLETTER_LIST_NAME,
  recordContactLead,
  recordNewsletterSubscriber,
} from "@/lib/admin-store";
import { sendTransactionalEmail } from "@/lib/email-engine";
import { buildContactLeadAlertEmail } from "@/lib/contact-email-templates";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      service?: string;
      notes?: string;
      eventUri?: string;
      inviteeUri?: string;
      turnstileToken?: string;
    };

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret && body.turnstileToken) {
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: body.turnstileToken,
          }),
        }
      );
      const verifyJson = (await verifyRes.json()) as { success?: boolean };
      if (!verifyJson.success) {
        return NextResponse.json(
          { error: "Security verification failed. Please try again." },
          { status: 400 }
        );
      }
    }

    const cleanName = String(body.name || "").trim() || "Calendly Invitee";
    const cleanEmail = String(body.email || "").trim().toLowerCase();
    const cleanPhone = String(body.phone || "").trim() || "Provided in Calendly";
    const cleanService =
      String(body.service || "").trim() || "30-Min Strategy Consultation";
    const extraNotes = String(body.notes || "").trim();

    const detailLines = [
      "Booked a 30-Minute Consultation via Calendly on katelladigital.com/contact.",
      extraNotes ? `Notes: ${extraNotes}` : "",
      body.eventUri ? `Calendly Event: ${body.eventUri}` : "",
      body.inviteeUri ? `Calendly Invitee: ${body.inviteeUri}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    // 1. Record as a new lead in the private Admin Dashboard Leads Inbox
    const lead = await recordContactLead({
      name: cleanName,
      email: cleanEmail || "booked-via-calendly@katelladigital.com",
      phone: cleanPhone,
      service: `Calendly · ${cleanService}`,
      details: detailLines,
      source: "calendly-booking",
    });

    // 2. Sync to Brevo List #5 (Katella Website Newsletter) & Dashboard Newsletter list
    if (cleanEmail && cleanEmail.includes("@")) {
      try {
        let brevoSynced = false;
        const brevoApiKey = process.env.BREVO_API_KEY;
        if (brevoApiKey) {
          const firstName = cleanName.split(/\s+/)[0] || cleanName;
          const brevoRes = await fetch("https://api.brevo.com/v3/contacts", {
            method: "POST",
            headers: {
              "api-key": brevoApiKey,
              "content-type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify({
              email: cleanEmail,
              attributes: {
                FIRSTNAME: firstName,
                NAME: cleanName,
              },
              listIds: [BREVO_NEWSLETTER_LIST_ID],
              updateEnabled: true,
            }),
          });
          brevoSynced =
            brevoRes.ok || brevoRes.status === 201 || brevoRes.status === 204;
        }

        await recordNewsletterSubscriber({
          email: cleanEmail,
          source: `calendly-booking (${cleanService})`,
          brevoListId: BREVO_NEWSLETTER_LIST_ID,
          brevoListName: BREVO_NEWSLETTER_LIST_NAME,
          brevoSynced,
        });
      } catch (err) {
        console.error("Calendly newsletter sync warning:", err);
      }
    }

    // 3. Send instant lead alert to info@katelladigital.com
    try {
      const companyEmail =
        process.env.CONTACT_EMAIL ||
        process.env.SENDER_EMAIL ||
        "info@katelladigital.com";
      const leadAlert = buildContactLeadAlertEmail({
        name: cleanName,
        email: cleanEmail || companyEmail,
        phone: cleanPhone,
        service: `Calendly 30-Min Call · ${cleanService}`,
        details: detailLines,
        companyEmail,
      });

      await sendTransactionalEmail({
        to: companyEmail,
        toName: "Katella Digital Leads",
        subject: `New Calendly Booking: ${cleanName} — ${cleanService}`,
        html: leadAlert.html,
        text: leadAlert.text,
        replyToEmail: cleanEmail && cleanEmail.includes("@") ? cleanEmail : companyEmail,
      });
    } catch (err) {
      console.error("Calendly alert email warning:", err);
    }

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error("Calendly booking capture error:", error);
    return NextResponse.json(
      { success: false, error: "Could not record Calendly booking." },
      { status: 500 }
    );
  }
}
