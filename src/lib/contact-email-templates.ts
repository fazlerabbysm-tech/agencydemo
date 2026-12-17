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

function buildSocialIconsHtml(siteBaseUrl: string): string {
  const safeBase = escapeHtml(siteBaseUrl.replace(/\/$/, ""));
  const iconSlugMap: Record<string, string> = {
    Facebook: "facebook",
    Instagram: "instagram",
    LinkedIn: "linkedin",
    X: "x",
    YouTube: "youtube",
  };

  const cells = siteConfig.socials.map((social) => {
    const slug = iconSlugMap[social.label] || social.label.toLowerCase();
    const label = escapeHtml(social.label);
    const hasUrl = social.href.startsWith("http");
    const imgTag = `<img src="${safeBase}/email-icons/${slug}.png" alt="${label}" width="34" height="34" style="display:block;width:34px;height:34px;border-radius:999px;border:0;" />`;

    if (hasUrl) {
      return `<td style="padding:0 9px 0 0;"><a href="${escapeHtml(social.href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}" style="display:inline-block;text-decoration:none;">${imgTag}</a></td>`;
    }
    return `<td style="padding:0 9px 0 0;">${imgTag}</td>`;
  });

  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0;">
      <tr>
        ${cells.join("")}
      </tr>
    </table>`;
}

/**
 * Shared Katella Digital crimson branded signature footer (Logo + Address + Phone + 5 Social Icons)
 * used across both Contact Form Thank-You emails and Outreach/Marketing emails.
 */
export function buildBrandedSignatureFooterHtml(
  siteBaseUrl: string,
  bottomNoteHtml: string
): string {
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;
  const safeAddress = escapeHtml(fullAddress);
  const safePhoneDisplay = escapeHtml(siteConfig.phone);
  const footerLogoRow = buildBrandLogoRow(siteBaseUrl, "footer");
  const socialIconsHtml = buildSocialIconsHtml(siteBaseUrl);

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-radius:14px;overflow:hidden;border-top:3px solid #C71F42;background:#140206;background:linear-gradient(135deg,#080002 0%,#26020B 52%,#6A0A20 100%);">
      <tr>
        <td style="padding:24px 28px 22px 28px;color:rgba(255,255,255,0.85);font-size:13px;line-height:1.65;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          ${footerLogoRow}

          <p style="margin:14px 0 4px 0;color:#f7e6ea;font-size:13.5px;line-height:1.6;">
            <a href="https://maps.google.com/?q=1660+W+Palm+Ln,+Anaheim,+CA+92802" target="_blank" rel="noopener noreferrer" style="color:#f7e6ea;text-decoration:none;">${safeAddress}</a>
          </p>
          <p style="margin:0 0 18px 0;font-size:13.5px;line-height:1.6;">
            <a href="${escapeHtml(siteConfig.phoneHref)}" style="color:#ff9ab0;text-decoration:none;font-weight:700;">${safePhoneDisplay}</a>
          </p>

          ${socialIconsHtml}

          <p style="margin:18px 0 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12);font-size:11.5px;line-height:1.55;color:rgba(255,220,228,0.62);">
            ${bottomNoteHtml}
          </p>
        </td>
      </tr>
    </table>`;
}

/**
 * Branded Katella Digital HTML shell for 4-step outreach emails,
 * matching the Contact Form Thank-You luxury crimson header & signature footer
 * while keeping copy personal, concise, and free of heavy promotional links/buttons.
 */
export function buildBrandedOutreachEmailHtml(params: {
  siteBaseUrl: string;
  subject: string;
  headline: string;
  subtitle?: string;
  bodyParagraphs: string[];
  highlightBusinessName?: string;
  signOffName: string;
}): string {
  const safeBase = params.siteBaseUrl.replace(/\/$/, "");
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;
  const safeAddress = escapeHtml(fullAddress);
  const safePhoneDisplay = escapeHtml(siteConfig.phone);
  const headerLogoRow = buildBrandLogoRow(safeBase, "header");
  const footerLogoRow = buildBrandLogoRow(safeBase, "footer");
  const socialIconsHtml = buildSocialIconsHtml(safeBase);
  const safeHeadline = escapeHtml(params.headline);
  const safeSubtitle = params.subtitle ? escapeHtml(params.subtitle) : "";
  const safeSignOff = escapeHtml(params.signOffName);

  const bizTarget = params.highlightBusinessName?.trim();
  const formatParagraph = (raw: string): string => {
    let escaped = escapeHtml(raw).replace(/\n/g, "<br />");
    if (bizTarget && bizTarget.length >= 2 && bizTarget.toLowerCase() !== "your business") {
      const escapedBiz = escapeHtml(bizTarget);
      const regex = new RegExp(
        escapedBiz.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "g"
      );
      escaped = escaped.replace(
        regex,
        `<strong style="color:#16070b;font-weight:700;">${escapedBiz}</strong>`
      );
    }
    return escaped;
  };

  const paragraphsHtml = params.bodyParagraphs
    .map((block, idx) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      const isGreeting = idx === 0 && /^hi\s+/i.test(trimmed);
      const marginBottom = isGreeting ? "16px" : "18px";
      return `<p style="margin:0 0 ${marginBottom} 0;color:${isGreeting ? "#16070b" : "#351a21"};">${formatParagraph(trimmed)}</p>`;
    })
    .join("\n              ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(params.subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f6eef0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f6eef0;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #ead8dd;box-shadow:0 14px 36px rgba(47,0,10,0.08);">
          <!-- Top Branded Crimson Satin Header -->
          <tr>
            <td style="background:#1c0207;background:linear-gradient(125deg,#060000 0%,#2F000A 36%,#9A0E28 74%,#C71F42 100%);padding:28px 34px 26px 34px;text-align:left;">
              ${headerLogoRow}
              ${
                safeSubtitle
                  ? `<p style="margin:0 0 7px 0;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#ff9ab0;">${safeSubtitle}</p>`
                  : ""
              }
              <h1 style="margin:0;font-size:21px;line-height:1.3;font-weight:800;color:#ffffff;letter-spacing:-0.35px;">
                ${safeHeadline}
              </h1>
            </td>
          </tr>

          <!-- Clean Editorial Body -->
          <tr>
            <td style="padding:32px 34px 28px 34px;color:#231015;font-size:15px;line-height:1.72;">
              ${paragraphsHtml}

              <!-- Personal Sign-Off -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:24px 0 0 0;border-top:1px solid #f0dfe4;">
                <tr>
                  <td style="padding-top:18px;font-size:14.5px;line-height:1.65;color:#231015;">
                    <p style="margin:0 0 2px 0;color:#5c3c45;">Best regards,</p>
                    <p style="margin:0;font-size:15.5px;font-weight:800;color:#16070b;">${safeSignOff}</p>
                    <p style="margin:2px 0 0 0;font-size:13px;color:#8a122c;font-weight:600;">Katella Digital</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Matching Luxury Crimson Signature Footer -->
          <tr>
            <td style="background:#140206;background:linear-gradient(135deg,#080002 0%,#26020B 52%,#6A0A20 100%);border-top:3px solid #C71F42;padding:26px 34px 24px 34px;color:rgba(255,255,255,0.85);font-size:13px;line-height:1.65;">
              ${footerLogoRow}

              <p style="margin:14px 0 4px 0;color:#f7e6ea;font-size:13.5px;line-height:1.6;">
                <a href="https://maps.google.com/?q=1660+W+Palm+Ln,+Anaheim,+CA+92802" target="_blank" rel="noopener noreferrer" style="color:#f7e6ea;text-decoration:none;">${safeAddress}</a>
              </p>
              <p style="margin:0 0 18px 0;font-size:13.5px;line-height:1.6;">
                <a href="${escapeHtml(siteConfig.phoneHref)}" style="color:#ff9ab0;text-decoration:none;font-weight:700;">${safePhoneDisplay}</a>
              </p>

              ${socialIconsHtml}

              <p style="margin:18px 0 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12);font-size:11.5px;line-height:1.55;color:rgba(255,220,228,0.62);">
                Sent directly by ${safeSignOff} at Katella Digital. Reply anytime to chat — or reply &ldquo;Not interested&rdquo; if you&apos;d prefer not to hear from us again.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Branded Thank-You confirmation email sent from info@katelladigital.com
 * whenever a visitor submits any contact/inquiry form on katelladigital.com.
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
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}, ${siteConfig.address.country}`;
  const safeAddress = escapeHtml(fullAddress);
  const safePhoneDisplay = escapeHtml(siteConfig.phone);

  const headerLogoRow = buildBrandLogoRow(siteBaseUrl, "header");
  const footerLogoRow = buildBrandLogoRow(siteBaseUrl, "footer");
  const socialIconsHtml = buildSocialIconsHtml(siteBaseUrl);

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

              <p style="margin:0 0 12px 0;font-size:14px;line-height:1.65;color:#5c3c45;">
                Prefer to pick a time right away? You can book a 30-minute slot directly on our calendar:
                <a href="${escapeHtml(siteConfig.calendlyUrl)}" target="_blank" rel="noopener noreferrer" style="color:#b81739;font-weight:700;text-decoration:underline;">Schedule a 30-Minute Call</a>.
              </p>

              <p style="margin:0;font-size:14px;line-height:1.65;color:#5c3c45;">
                If you&apos;d like to add any extra details in the meantime, simply reply directly to this email.
              </p>
            </td>
          </tr>

          <!-- Minimal Luxury Crimson Signature Footer: Branding + Address + Phone + Social Icons -->
          <tr>
            <td style="background:#140206;background:linear-gradient(135deg,#080002 0%,#26020B 52%,#6A0A20 100%);border-top:3px solid #C71F42;padding:28px 34px 26px 34px;color:rgba(255,255,255,0.85);font-size:13px;line-height:1.65;">
              ${footerLogoRow}

              <p style="margin:14px 0 4px 0;color:#f7e6ea;font-size:13.5px;line-height:1.6;">
                <a href="https://maps.google.com/?q=1660+W+Palm+Ln,+Anaheim,+CA+92802" target="_blank" rel="noopener noreferrer" style="color:#f7e6ea;text-decoration:none;">${safeAddress}</a>
              </p>
              <p style="margin:0 0 18px 0;font-size:13.5px;line-height:1.6;">
                <a href="${escapeHtml(siteConfig.phoneHref)}" style="color:#ff9ab0;text-decoration:none;font-weight:700;">${safePhoneDisplay}</a>
              </p>

              <!-- Crisp Social Media Icons -->
              ${socialIconsHtml}

              <!-- Clean Form-Context Footer Note (avoids '2026 Katella' Gmail Maps auto-link) -->
              <p style="margin:18px 0 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12);font-size:11.5px;line-height:1.55;color:rgba(255,220,228,0.62);">
                You received this confirmation because you submitted an inquiry on <a href="${escapeHtml(siteBaseUrl)}" target="_blank" rel="noopener noreferrer" style="color:#ff9ab0;text-decoration:none;font-weight:600;">katelladigital.com</a>. Reply directly anytime to reach our team.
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

Prefer to pick a time right away? Schedule a 30-minute consultation here: ${siteConfig.calendlyUrl}

If you'd like to add any extra details in the meantime, simply reply directly to this email.

---
Katella Digital
${fullAddress}
${siteConfig.phone}
${companyEmail}
`;

  return { subject, html, text };
}

/**
 * Internal Lead Notification email sent to info@katelladigital.com when a visitor submits a form.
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
