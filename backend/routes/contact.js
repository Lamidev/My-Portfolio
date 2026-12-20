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
      </head>
      <body style="margin:0;padding:24px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#09090b;">
        <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <div style="background:#09090b;color:#ffffff;padding:32px 28px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#a1a1aa;">Lamidev Portfolio</p>
            <h1 style="margin:0;font-size:22px;font-weight:700;">New Project Inquiry</h1>
          </div>
          <div style="padding:32px 28px;">
            <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#71717a;">From</p>
            <p style="margin:0 0 20px;font-size:15px;font-weight:600;color:#09090b;">${safeName} &lt;${safeEmail}&gt;</p>

            <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#71717a;">Subject</p>
            <p style="margin:0 0 20px;font-size:15px;color:#09090b;">${safeSubject}</p>

            <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#71717a;">Message</p>
            <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:12px;padding:18px;font-size:14px;line-height:1.65;color:#27272a;white-space:pre-wrap;">${safeMessage}</div>
          </div>
          <div style="padding:18px 28px;border-top:1px solid #f4f4f5;font-size:12px;color:#71717a;text-align:center;">
            Reply directly to this email to respond to ${safeName}.
          </div>
        </div>
      </body>
      </html>
    `;

    const userEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
      </head>
      <body style="margin:0;padding:24px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#09090b;">
        <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <div style="background:#09090b;color:#ffffff;padding:32px 28px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#a1a1aa;">Akinyemi Oluwatosin</p>
            <h1 style="margin:0;font-size:22px;font-weight:700;">Thanks for reaching out, ${safeName}.</h1>
          </div>
          <div style="padding:32px 28px;">
            <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#27272a;">
              I've received your message regarding <strong>${safeSubject}</strong> and will get back to you shortly.
            </p>
            <p style="margin:0 0 24px;font-size:14px;line-height:1.65;color:#52525b;">
              In the meantime, feel free to connect on LinkedIn or GitHub.
            </p>
            <div>
              <a href="https://www.linkedin.com/in/akinyemi-oluwatosin-95519130b/" style="display:inline-block;background:#09090b;color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:9999px;font-size:13px;font-weight:600;margin-right:8px;">LinkedIn</a>
              <a href="https://github.com/Lamidev" style="display:inline-block;background:#f4f4f5;color:#09090b;text-decoration:none;padding:10px 20px;border-radius:9999px;font-size:13px;font-weight:600;">GitHub</a>
            </div>
          </div>
          <div style="padding:18px 28px;border-top:1px solid #f4f4f5;font-size:12px;color:#71717a;text-align:center;">
            &copy; ${new Date().getFullYear()} Lamidev &middot; Akinyemi Oluwatosin
          </div>
        </div>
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
