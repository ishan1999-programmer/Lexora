import "server-only";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface LexoraEmailOptions {
  preheader: string;
  title: string;
  message: string;
  actionLabel: string;
  actionUrl: string;
  note?: string;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function createLexoraEmail({
  preheader,
  title,
  message,
  actionLabel,
  actionUrl,
  note,
}: LexoraEmailOptions) {
  const safeActionUrl = escapeHtml(actionUrl);
  const safeActionLabel = escapeHtml(actionLabel);
  const safePreheader = escapeHtml(preheader);
  const safeTitle = escapeHtml(title);
  const safeMessage = escapeHtml(message);
  const safeNote = note ? escapeHtml(note) : "";

  const html = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark" />
        <title>${safeTitle}</title>
      </head>
      <body style="margin:0;padding:0;background-color:#141510;color:#e8e7e4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${safePreheader}</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#141510;padding:40px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;">
                <tr>
                  <td style="padding:0 0 18px 4px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td align="center" valign="middle" width="34" height="34" style="width:34px;height:34px;border-radius:10px;background-color:#a7ad78;color:#1a1b14;font-size:18px;font-weight:800;">L</td>
                        <td style="padding-left:10px;color:#eeede8;font-size:18px;font-weight:700;letter-spacing:-0.4px;">Lexora</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px 32px 28px;border:1px solid #34362b;border-radius:18px;background-color:#1d1e1b;">
                    <p style="margin:0 0 10px;color:#a7ad78;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">Write Better. Express Smarter.</p>
                    <h1 style="margin:0 0 14px;color:#eeede8;font-size:25px;line-height:1.25;letter-spacing:-0.6px;">${safeTitle}</h1>
                    <p style="margin:0;color:#b7b6ad;font-size:15px;line-height:1.7;">${safeMessage}</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:26px 0 22px;">
                      <tr>
                        <td align="center" style="border-radius:10px;background-color:#a7ad78;">
                          <a href="${safeActionUrl}" style="display:inline-block;padding:13px 20px;border:1px solid #a7ad78;border-radius:10px;color:#1a1b14;font-size:14px;font-weight:700;text-decoration:none;">${safeActionLabel}</a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:0 0 8px;color:#8f8e84;font-size:12px;line-height:1.6;">If the button doesn’t work, copy and paste this link into your browser:</p>
                    <p style="margin:0;overflow-wrap:anywhere;color:#c6cb91;font-size:12px;line-height:1.6;"><a href="${safeActionUrl}" style="color:#c6cb91;">${safeActionUrl}</a></p>
                    ${safeNote ? `<div style="margin-top:22px;padding-top:18px;border-top:1px solid #34352f;"><p style="margin:0;color:#96958c;font-size:12px;line-height:1.65;">${safeNote}</p></div>` : ""}
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:20px 16px 0;color:#77766e;font-size:12px;line-height:1.6;">
                    Sent with care by Lexora.<br />Your AI-powered writing companion.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  const text = [
    title,
    "",
    message,
    "",
    `${actionLabel}: ${actionUrl}`,
    note ? `\n${note}` : "",
    "",
    "Sent with care by Lexora. Your AI-powered writing companion.",
  ].join("\n");

  return { html, text };
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const { data, error } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to,
    subject,
    html,
    text,
  });

  if (error) {
    throw new Error("Failed to send email");
  }

  return data;
}
