import { siteConfig } from "@/lib/site-config";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface ContactTemplateData {
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
  companyEmail?: string;
  siteBaseUrl?: string;
}

function buildBrandLogoRow(siteBaseUrl: string): string {
  const safeBase = escapeHtml(siteBaseUrl.replace(/\/$/, ""));
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px 0;">
      <tr>
        <td style="vertical-align:middle;">
          <img src="${safeBase}/email-logo.png" alt="Katella Digital" width="34" height="34" style="display:block;width:34px;height:34px;border-radius:8px;border:0;" />
        </td>
        <td style="vertical-align:middle;padding:0 12px;">
          <div style="width:1px;height:22px;background:rgba(255,255,255,0.34);"></div>
        </td>
        <td style="vertical-align:middle;font-size:18px;line-height:1;color:#ffffff;letter-spacing:-0.3px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <strong style="font-weight:800;color:#ffffff;">Katella</strong> <span style="font-weight:400;color:rgba(255,255,255,0.92);">Digital</span>
        </td>
      </tr>
    </table>`;
}

/**
 * Branded Thank-You confirmation email sent from info@katella.digital
 * whenever a visitor submits any contact/inquiry form on katella.digital.
 */
export function buildContactThankYouEmail(data: ContactTemplateData): {
  subject: string;
  html: string;
  text: string;
} {
  const companyEmail = data.companyEmail || siteConfig.email;
  const siteBaseUrl = (
    data.siteBaseUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    siteConfig.url
  ).replace(/\/$/, "");

  const safeName = escapeHtml(data.name.trim());
  const firstName = escapeHtml(data.name.trim().split(/\s+/)[0] || "there");
  const safeEmail = escapeHtml(data.email.trim());
  const safePhone = escapeHtml(data.phone.trim());
  const safeService = escapeHtml(data.service.trim());
  const safeCompanyEmail = escapeHtml(companyEmail);
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;
  const safeAddress = escapeHtml(fullAddress);
  const safePhoneDisplay = escapeHtml(siteConfig.phone);
  const safeHours = escapeHtml(siteConfig.hours);
  const safeSiteBaseUrl = escapeHtml(siteBaseUrl);

  const logoRow = buildBrandLogoRow(siteBaseUrl);

  const subject = `Thank you for contacting Katella Digital, ${data.name.trim().split(/\s+/)[0] || data.name.trim()}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f6eef0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f6eef0;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #ead8dd;box-shadow:0 16px 40px rgba(47,0,10,0.08);">
          <!-- Top Branded Crimson Satin Header -->
          <tr>
            <td style="background:#1c0207;background:linear-gradient(125deg,#060000 0%,#2F000A 36%,#9A0E28 74%,#C71F42 100%);padding:32px 34px 30px 34px;text-align:left;">
              ${logoRow}
              <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#ff9ab0;">
                INQUIRY CONFIRMATION
              </p>
              <h1 style="margin:0 0 8px 0;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;letter-spacing:-0.4px;">
                Thank you for reaching out, ${firstName}.
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.84);">
                We&apos;ve received your inquiry and our Anaheim strategy team is reviewing your project details.
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:32px 34px 26px 34px;color:#231015;font-size:15px;line-height:1.7;">
              <p style="margin:0 0 18px 0;">
                Hi <strong>${safeName}</strong>,
              </p>
              <p style="margin:0 0 22px 0;color:#3d2027;">
                Thank you for contacting <strong>Katella Digital</strong> regarding <strong style="color:#b81739;">${safeService}</strong>. A senior strategist from our team is personally reviewing your submission so we can come back with relevant, practical ideas tailored to your goals.
              </p>

              <!-- Inquiry Summary Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 26px 0;background-color:#fdf5f7;border:1px solid #f2dce2;border-left:4px solid #C71F42;border-radius:10px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 12px 0;font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#9A0E28;">
                      YOUR SUBMISSION SUMMARY
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:13.5px;line-height:1.55;">
                      <tr>
                        <td style="padding:5px 0;color:#6f4d56;font-weight:600;width:130px;vertical-align:top;">Service</td>
                        <td style="padding:5px 0;color:#16070b;font-weight:700;">${safeService}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Email</td>
                        <td style="padding:5px 0;color:#16070b;">${safeEmail}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Phone</td>
                        <td style="padding:5px 0;color:#16070b;">${safePhone}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Response Time</td>
                        <td style="padding:5px 0;color:#16070b;">Within 1 business day</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- What Happens Next -->
              <p style="margin:0 0 14px 0;font-size:13px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#16070b;">
                What Happens Next
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 26px 0;">
                <tr>
                  <td style="width:32px;vertical-align:top;padding:0 0 14px 0;">
                    <div style="width:24px;height:24px;border-radius:999px;background-color:#fce7ec;color:#C71F42;font-size:11px;font-weight:800;line-height:24px;text-align:center;">01</div>
                  </td>
                  <td style="vertical-align:top;padding:0 0 14px 10px;font-size:14px;line-height:1.6;color:#3d2027;">
                    <strong style="color:#16070b;">Senior Strategy Review</strong> — We audit your goals, market, and current digital footprint.
                  </td>
                </tr>
                <tr>
                  <td style="width:32px;vertical-align:top;padding:0 0 14px 0;">
                    <div style="width:24px;height:24px;border-radius:999px;background-color:#fce7ec;color:#C71F42;font-size:11px;font-weight:800;line-height:24px;text-align:center;">02</div>
                  </td>
                  <td style="vertical-align:top;padding:0 0 14px 10px;font-size:14px;line-height:1.6;color:#3d2027;">
                    <strong style="color:#16070b;">Personal Follow-Up</strong> — We reach out directly to schedule a focused discovery call at your convenience.
                  </td>
                </tr>
                <tr>
                  <td style="width:32px;vertical-align:top;padding:0;">
                    <div style="width:24px;height:24px;border-radius:999px;background-color:#fce7ec;color:#C71F42;font-size:11px;font-weight:800;line-height:24px;text-align:center;">03</div>
                  </td>
                  <td style="vertical-align:top;padding:0 0 0 10px;font-size:14px;line-height:1.6;color:#3d2027;">
                    <strong style="color:#16070b;">Clear Growth Roadmap</strong> — You get a practical plan, timeline, and transparent next steps.
                  </td>
                </tr>
              </table>

              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 22px 0;">
                <tr>
                  <td style="border-radius:999px;background-color:#C71F42;">
                    <a href="${safeSiteBaseUrl}/portfolio" style="display:inline-block;padding:12px 26px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">
                      Explore Our Work &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13.5px;line-height:1.6;color:#6f4d56;">
                Have additional details, links, or a brief to share? Simply reply directly to this email and it will reach our team right away.
              </p>
            </td>
          </tr>

          <!-- Agency Contact & Address Footer -->
          <tr>
            <td style="background-color:#120307;padding:24px 34px;color:rgba(255,255,255,0.78);font-size:12.5px;line-height:1.75;">
              <p style="margin:0 0 6px 0;font-size:14px;font-weight:800;color:#ffffff;letter-spacing:-0.2px;">
                Katella Digital <span style="font-weight:400;color:rgba(255,255,255,0.55);font-size:12px;">&middot; Full-Service Digital Marketing Agency</span>
              </p>
              <p style="margin:0 0 8px 0;color:rgba(255,255,255,0.72);">
                <strong style="color:#ffffff;">Office:</strong> ${safeAddress}<br />
                <strong style="color:#ffffff;">Phone:</strong> <a href="${escapeHtml(siteConfig.phoneHref)}" style="color:#ff9ab0;text-decoration:none;">${safePhoneDisplay}</a> &nbsp;&middot;&nbsp;
                <strong style="color:#ffffff;">Email:</strong> <a href="mailto:${safeCompanyEmail}" style="color:#ff9ab0;text-decoration:none;">${safeCompanyEmail}</a><br />
                <strong style="color:#ffffff;">Website:</strong> <a href="${safeSiteBaseUrl}" style="color:#ff9ab0;text-decoration:none;">katella.digital</a> &nbsp;&middot;&nbsp;
                <strong style="color:#ffffff;">Hours:</strong> ${safeHours}
              </p>
              <p style="margin:12px 0 0 0;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);font-size:11px;color:rgba(255,255,255,0.48);">
                You are receiving this email because you submitted an inquiry on katella.digital.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `Hi ${data.name.trim()},

Thank you for contacting Katella Digital regarding ${data.service.trim()}.

We've received your inquiry and a senior strategist from our Anaheim team is reviewing your project details.

YOUR SUBMISSION SUMMARY
- Service: ${data.service.trim()}
- Email: ${data.email.trim()}
- Phone: ${data.phone.trim()}
- Response Time: Within 1 business day

WHAT HAPPENS NEXT
1. Senior Strategy Review — We audit your goals, market, and current digital footprint.
2. Personal Follow-Up — We reach out directly to schedule a focused discovery call.
3. Clear Growth Roadmap — You get a practical plan, timeline, and transparent next steps.

Need to add anything? Just reply directly to this email.

---
Katella Digital — Full-Service Digital Marketing Agency
Office: ${fullAddress}
Phone: ${siteConfig.phone}
Email: ${companyEmail}
Website: ${siteBaseUrl}
Hours: ${siteConfig.hours}
`;

  return { subject, html, text };
}

/**
 * Internal Lead Notification email sent to info@katella.digital when a visitor submits a form.
 */
export function buildContactLeadAlertEmail(data: ContactTemplateData): {
  subject: string;
  html: string;
  text: string;
} {
  const siteBaseUrl = (
    data.siteBaseUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    siteConfig.url
  ).replace(/\/$/, "");

  const safeName = escapeHtml(data.name.trim());
  const safeEmail = escapeHtml(data.email.trim());
  const safePhone = escapeHtml(data.phone.trim());
  const safeService = escapeHtml(data.service.trim());
  const safeDetails = escapeHtml(data.details.trim());
  const logoRow = buildBrandLogoRow(siteBaseUrl);

  const subject = `New Lead: ${data.name.trim()} — ${data.service.trim()}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f6eef0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ead8dd;">
    <div style="background:linear-gradient(120deg,#060000 0%,#2F000A 38%,#9A0E28 74%,#C71F42 100%);padding:24px 28px;">
      ${logoRow}
      <p style="margin:0 0 6px 0;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#ff9ab0;">NEW WEBSITE LEAD</p>
      <h2 style="margin:0;color:#ffffff;font-size:21px;font-weight:800;">${safeName} — ${safeService}</h2>
    </div>
    <div style="padding:26px 28px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:9px 0;font-weight:700;color:#6f4d56;width:110px;border-bottom:1px solid #f2e5e8;">Name</td><td style="padding:9px 0;color:#16070b;border-bottom:1px solid #f2e5e8;">${safeName}</td></tr>
        <tr><td style="padding:9px 0;font-weight:700;color:#6f4d56;border-bottom:1px solid #f2e5e8;">Email</td><td style="padding:9px 0;color:#16070b;border-bottom:1px solid #f2e5e8;"><a href="mailto:${safeEmail}" style="color:#C71F42;text-decoration:none;font-weight:600;">${safeEmail}</a></td></tr>
        <tr><td style="padding:9px 0;font-weight:700;color:#6f4d56;border-bottom:1px solid #f2e5e8;">Phone</td><td style="padding:9px 0;color:#16070b;border-bottom:1px solid #f2e5e8;">${safePhone}</td></tr>
        <tr><td style="padding:9px 0;font-weight:700;color:#6f4d56;border-bottom:1px solid #f2e5e8;">Service</td><td style="padding:9px 0;color:#C71F42;font-weight:700;border-bottom:1px solid #f2e5e8;">${safeService}</td></tr>
      </table>
      <p style="margin:20px 0 8px 0;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#6f4d56;">Project Goals &amp; Details</p>
      <div style="background:#fdf4f6;border-left:3px solid #E81C49;padding:16px 18px;border-radius:0 10px 10px 0;white-space:pre-wrap;color:#1f0a0f;font-size:14px;line-height:1.65;">${safeDetails}</div>
      <p style="margin:20px 0 0 0;color:#7e5d66;font-size:12px;">
        Submitted: ${new Date().toISOString()} &middot; Hit Reply to email ${safeName} directly, or open your <strong>private Katella Digital CRM dashboard</strong> to manage this lead.
      </p>
    </div>
  </div>
</body>
</html>`;

  const text = `New Website Lead — Katella Digital
Name: ${data.name.trim()}
Email: ${data.email.trim()}
Phone: ${data.phone.trim()}
Service: ${data.service.trim()}

Project Goals & Details:
${data.details.trim()}
`;

  return { subject, html, text };
}
