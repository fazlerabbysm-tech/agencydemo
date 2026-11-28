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

function buildBrandLogoRow(
  siteBaseUrl: string,
  size: "header" | "footer" = "header"
): string {
  const safeBase = escapeHtml(siteBaseUrl.replace(/\/$/, ""));
  const imgSize = size === "header" ? 34 : 28;
  const barHeight = size === "header" ? 22 : 18;
  const fontSize = size === "header" ? 18 : 16;
  const marginBottom = size === "header" ? "18px" : "0";
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 ${marginBottom} 0;">
      <tr>
        <td style="vertical-align:middle;">
          <img src="${safeBase}/email-logo.png" alt="Katella Digital" width="${imgSize}" height="${imgSize}" style="display:block;width:${imgSize}px;height:${imgSize}px;border-radius:7px;border:0;" />
        </td>
        <td style="vertical-align:middle;padding:0 11px;">
          <div style="width:1px;height:${barHeight}px;background:rgba(255,255,255,0.34);"></div>
        </td>
        <td style="vertical-align:middle;font-size:${fontSize}px;line-height:1;color:#ffffff;letter-spacing:-0.3px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <strong style="font-weight:800;color:#ffffff;">Katella</strong> <span style="font-weight:400;color:rgba(255,255,255,0.92);">Digital</span>
        </td>
      </tr>
    </table>`;
}

function buildSocialPillsHtml(): string {
  const pills = siteConfig.socials.map((social) => {
    const label = escapeHtml(social.label);
    const hasUrl = social.href.startsWith("http");
    const pillStyle =
      "display:inline-block;padding:6px 12px;border-radius:999px;background-color:rgba(255,255,255,0.07);border:1px solid rgba(255,154,176,0.28);color:#ffe4ea;font-size:11.5px;font-weight:600;letter-spacing:0.2px;text-decoration:none;line-height:1.2;";
    if (hasUrl) {
      return `<td style="padding:0 6px 6px 0;"><a href="${escapeHtml(social.href)}" target="_blank" rel="noopener noreferrer" style="${pillStyle}">${label}</a></td>`;
    }
    return `<td style="padding:0 6px 6px 0;"><span style="${pillStyle}">${label}</span></td>`;
  });

  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0;">
      <tr>
        ${pills.join("")}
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
  const currentYear = new Date().getFullYear();

  const headerLogoRow = buildBrandLogoRow(siteBaseUrl, "header");
  const footerLogoRow = buildBrandLogoRow(siteBaseUrl, "footer");
  const socialPillsHtml = buildSocialPillsHtml();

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
              ${headerLogoRow}
              <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#ff9ab0;">
                INQUIRY CONFIRMATION
              </p>
              <h1 style="margin:0 0 8px 0;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff;letter-spacing:-0.4px;">
                Thank you for reaching out, ${firstName}.
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.86);">
                We&apos;ve received your inquiry and our team is already on it.
              </p>
            </td>
          </tr>

          <!-- Clean & Simple Main Body -->
          <tr>
            <td style="padding:32px 34px 30px 34px;color:#231015;font-size:15px;line-height:1.7;">
              <p style="margin:0 0 14px 0;">
                Hi <strong>${safeName}</strong>,
              </p>
              <p style="margin:0 0 22px 0;color:#3d2027;">
                Thank you for contacting <strong>Katella Digital</strong> regarding <strong style="color:#b81739;">${safeService}</strong>. We have received your message and a member of our team will get back to you within <strong style="color:#16070b;">24 hours</strong>.
              </p>

              <!-- Inquiry Summary Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 22px 0;background-color:#fdf5f7;border:1px solid #f2dce2;border-left:4px solid #C71F42;border-radius:10px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 10px 0;font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#9A0E28;">
                      YOUR SUBMISSION SUMMARY
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:13.5px;line-height:1.55;">
                      <tr>
                        <td style="padding:4px 0;color:#6f4d56;font-weight:600;width:130px;vertical-align:top;">Service</td>
                        <td style="padding:4px 0;color:#16070b;font-weight:700;">${safeService}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Email</td>
                        <td style="padding:4px 0;color:#16070b;"><a href="mailto:${safeEmail}" style="color:#16070b;text-decoration:none;">${safeEmail}</a></td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Phone</td>
                        <td style="padding:4px 0;color:#16070b;">${safePhone}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6f4d56;font-weight:600;vertical-align:top;">Response Time</td>
                        <td style="padding:4px 0;color:#b81739;font-weight:700;">Within 24 hours</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:14px;line-height:1.65;color:#5c3c45;">
                If you&apos;d like to add any extra details in the meantime, simply reply directly to this email.
              </p>
            </td>
          </tr>

          <!-- Luxury Crimson Branded Signature Footer -->
          <tr>
            <td style="background:#140206;background:linear-gradient(135deg,#080002 0%,#26020B 52%,#6A0A20 100%);border-top:3px solid #C71F42;padding:28px 34px 26px 34px;color:rgba(255,255,255,0.82);font-size:12.5px;line-height:1.65;">
              <!-- Footer Brand Row -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px 0;">
                <tr>
                  <td style="vertical-align:middle;">
                    ${footerLogoRow}
                    <p style="margin:6px 0 0 0;font-size:11.5px;color:rgba(255,220,228,0.68);letter-spacing:0.3px;">
                      Full-Service Digital Marketing, Branding &amp; Web Engineering
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Contact Info Grid Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px 0;background-color:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:12px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:12.5px;line-height:1.6;">
                      <tr>
                        <td style="padding:3px 0;width:72px;color:#ff9ab0;font-weight:700;vertical-align:top;">Address</td>
                        <td style="padding:3px 0;color:#f7e6ea;">
                          <a href="https://maps.google.com/?q=1660+W+Palm+Ln,+Anaheim,+CA+92802" target="_blank" rel="noopener noreferrer" style="color:#f7e6ea;text-decoration:none;">${safeAddress}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:3px 0;color:#ff9ab0;font-weight:700;vertical-align:top;">Phone</td>
                        <td style="padding:3px 0;color:#f7e6ea;">
                          <a href="${escapeHtml(siteConfig.phoneHref)}" style="color:#ffffff;text-decoration:none;font-weight:600;">${safePhoneDisplay}</a>
                          <span style="color:rgba(255,255,255,0.35);padding:0 8px;">|</span>
                          <span style="color:rgba(255,220,228,0.75);">${safeHours}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:3px 0;color:#ff9ab0;font-weight:700;vertical-align:top;">Email</td>
                        <td style="padding:3px 0;color:#f7e6ea;">
                          <a href="mailto:${safeCompanyEmail}" style="color:#ffffff;text-decoration:none;font-weight:600;">${safeCompanyEmail}</a>
                          <span style="color:rgba(255,255,255,0.35);padding:0 8px;">|</span>
                          <a href="${safeSiteBaseUrl}" target="_blank" rel="noopener noreferrer" style="color:#ff9ab0;text-decoration:none;font-weight:600;">katella.digital</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Social Links Row -->
              <p style="margin:0 0 9px 0;font-size:10.5px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:rgba(255,190,205,0.72);">
                CONNECT WITH US
              </p>
              ${socialPillsHtml}

              <!-- Bottom Hairline Copyright -->
              <p style="margin:14px 0 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12);font-size:11px;color:rgba(255,220,228,0.52);">
                &copy; ${currentYear} Katella Digital &middot; You received this confirmation because you submitted an inquiry on katella.digital.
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

We have received your message and a member of our team will get back to you within 24 hours.

YOUR SUBMISSION SUMMARY
- Service: ${data.service.trim()}
- Email: ${data.email.trim()}
- Phone: ${data.phone.trim()}
- Response Time: Within 24 hours

If you'd like to add any extra details in the meantime, simply reply directly to this email.

---
Katella Digital — Full-Service Digital Marketing, Branding & Web Engineering
Address: ${fullAddress}
Phone: ${siteConfig.phone} (${siteConfig.hours})
Email: ${companyEmail}
Website: ${siteBaseUrl}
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
  const logoRow = buildBrandLogoRow(siteBaseUrl, "header");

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
