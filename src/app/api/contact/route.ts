import { NextRequest, NextResponse } from "next/server";
import {
  BREVO_NEWSLETTER_LIST_ID,
  BREVO_NEWSLETTER_LIST_NAME,
  recordContactLead,
  recordNewsletterSubscriber,
} from "@/lib/admin-store";
import { sendTransactionalEmail } from "@/lib/email-engine";
import {
  buildContactLeadAlertEmail,
  buildContactThankYouEmail,
} from "@/lib/contact-email-templates";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      service,
      details,
      mathAnswer,
      mathExpected,
      turnstileToken,
    } = body;

    // 1. Verify math captcha
    if (parseInt(mathAnswer, 10) !== mathExpected) {
      return NextResponse.json(
        { success: false, error: "Math verification failed." },
        { status: 400 }
      );
    }

    // 2. Verify Cloudflare Turnstile (if configured)
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret && turnstileToken) {
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: turnstileToken,
          }),
        }
      );
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return NextResponse.json(
          { success: false, error: "Security verification failed." },
          { status: 400 }
        );
      }
    }

    // 3. Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !service?.trim() ||
      !details?.trim()
    ) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanService = String(service).trim();
    const cleanDetails = String(details).trim();

    // 4. Persist lead to private CRM Leads Inbox
    try {
      await recordContactLead({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        service: cleanService,
        details: cleanDetails,
        source: "katelladigital.com",
      });
    } catch (storageErr) {
      console.error("Lead storage warning:", storageErr);
    }

    // 4b. Also add submitter to Brevo List #5 (Katella Website Newsletter) & Dashboard Newsletter list for remarketing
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
            email: cleanEmail.toLowerCase(),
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
        source: `contact-form (${cleanService})`,
        brevoListId: BREVO_NEWSLETTER_LIST_ID,
        brevoListName: BREVO_NEWSLETTER_LIST_NAME,
        brevoSynced,
      });
    } catch (newsletterErr) {
      console.error("Contact-to-newsletter sync warning:", newsletterErr);
    }

    const companyEmail =
      process.env.CONTACT_EMAIL ||
      process.env.SENDER_EMAIL ||
      "info@katelladigital.com";

    const templateData = {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      service: cleanService,
      details: cleanDetails,
      companyEmail,
    };

    const leadEmail = buildContactLeadAlertEmail(templateData);
    const thankYouEmail = buildContactThankYouEmail(templateData);

    const ownerCopyEmail = "fazlerabbysm@gmail.com";

    // 5. Send via Brevo / Resend (from info@katelladigital.com) + always copy fazlerabbysm@gmail.com
    const [leadSend] = await Promise.all([
      sendTransactionalEmail({
        to: companyEmail,
        toName: "Katella Digital Leads",
        subject: leadEmail.subject,
        html: leadEmail.html,
        text: leadEmail.text,
        replyToEmail: cleanEmail,
      }),
      companyEmail.toLowerCase() !== ownerCopyEmail
        ? sendTransactionalEmail({
            to: ownerCopyEmail,
            toName: "Fazz · Katella Digital",
            subject: leadEmail.subject,
            html: leadEmail.html,
            text: leadEmail.text,
            replyToEmail: cleanEmail,
          }).catch((err) => {
            console.error("Owner copy email warning:", err);
          })
        : Promise.resolve(),
    ]);

    if (!leadSend.ok) {
      console.error("Lead notification email error:", leadSend.error);
      return NextResponse.json(
        {
          success: false,
          error: `Failed to send. Please email us directly at ${companyEmail}`,
        },
        { status: 500 }
      );
    }

    const autoReplySend = await sendTransactionalEmail({
      to: cleanEmail,
      toName: cleanName,
      subject: thankYouEmail.subject,
      html: thankYouEmail.html,
      text: thankYouEmail.text,
      replyToEmail: companyEmail,
    });

    if (!autoReplySend.ok) {
      console.error("Auto-reply email warning:", autoReplySend.error);
    }

    return NextResponse.json({
      success: true,
      provider: leadSend.provider,
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
