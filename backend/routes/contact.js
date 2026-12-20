const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

router.post("/send-email", async (req, res) => {
  const name = (req.body?.name || "").trim();
  const email = (req.body?.email || "").trim();
  const subject = (req.body?.subject || "").trim();
  const message = (req.body?.message || "").trim();

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: "All fields are required.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      error: "Please provide a valid email address.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.verify();

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const ownerEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:32px 16px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#09090b;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e4e4e7;overflow:hidden;">
          <tr>
            <td style="padding:32px 32px 24px;border-bottom:1px solid #f4f4f5;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#71717a;">Lamidev &middot; New Inquiry</p>
              <h1 style="margin:0;font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#09090b;">${safeSubject}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
                <tr>
                  <td style="padding-bottom:14px;">
                    <p style="margin:0 0 3px;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#71717a;">Sender</p>
                    <p style="margin:0;font-size:15px;font-weight:600;color:#09090b;">${safeName}</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p style="margin:0 0 3px;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#71717a;">Email</p>
                    <p style="margin:0;font-size:14px;color:#27272a;"><a href="mailto:${safeEmail}" style="color:#09090b;text-decoration:underline;">${safeEmail}</a></p>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#71717a;">Message</p>
              <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;padding:20px;font-size:14px;line-height:1.7;color:#27272a;white-space:pre-wrap;">${safeMessage}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background:#fafafa;border-top:1px solid #f4f4f5;font-size:12px;color:#71717a;text-align:center;">
              Hit reply in Gmail to respond directly to ${safeName}.
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const userEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:32px 16px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#09090b;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e4e4e7;overflow:hidden;">
          <tr>
            <td style="padding:36px 32px 24px;border-bottom:1px solid #f4f4f5;">
              <p style="margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:-0.02em;color:#09090b;">Lamidev<span style="color:#71717a;">.</span></p>
              <h1 style="margin:0;font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#09090b;">Thanks for reaching out, ${safeName}.</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#27272a;">
                I&rsquo;ve received your message regarding <strong style="color:#09090b;">${safeSubject}</strong> and will get back to you shortly.
              </p>
              <p style="margin:0 0 28px;font-size:14px;line-height:1.7;color:#52525b;">
                In the meantime, feel free to connect with me on LinkedIn or Instagram.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="https://www.linkedin.com/in/akinyemi-oluwatosin-95519130b/" style="display:inline-block;background:#09090b;color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:9999px;font-size:13px;font-weight:600;">LinkedIn</a>
                  </td>
                  <td>
                    <a href="https://www.instagram.com/thisslami/" style="display:inline-block;background:#f4f4f5;color:#09090b;text-decoration:none;padding:11px 22px;border-radius:9999px;font-size:13px;font-weight:600;border:1px solid #e4e4e7;">Instagram</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background:#fafafa;border-top:1px solid #f4f4f5;font-size:12px;color:#71717a;">
              &copy; ${new Date().getFullYear()} Akinyemi Oluwatosin (Lamidev) &middot; Full-Stack Engineer &amp; AI Video Director
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    await Promise.all([
      transporter.sendMail({
        from: `"Lamidev Portfolio" <${process.env.EMAIL_USER}>`,
        to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
        replyTo: email,
        subject: `New Inquiry: ${subject}`,
        html: ownerEmailHTML,
      }),
      transporter.sendMail({
        from: `"Akinyemi Oluwatosin" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Got your message — Akinyemi Oluwatosin",
        html: userEmailHTML,
      }),
    ]);

    return res.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Email sending error:", {
      message: error.message,
      code: error.code,
      command: error.command,
    });
    return res.status(500).json({
      success: false,
      error: "Failed to send email. Please try again later.",
    });
  }
});

module.exports = router;
