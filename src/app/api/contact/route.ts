import { NextResponse } from "next/server";

const RESEND_API_URL = "https://api.resend.com/emails";

async function sendResendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Resend error (${res.status}): ${err}`);
  }
  return res.json();
}

export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const company = String(data.company ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const interest = String(data.interest ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email and message." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Tributum Group <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    console.warn("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL not configured; logging only.", {
      name,
      email,
      company,
      phone,
      interest,
    });
    return NextResponse.json({ ok: true });
  }

  try {
    await Promise.all([
      // 1. Notification email to your team
      sendResendEmail(apiKey, {
        from: `${name} <${process.env.CONTACT_TO_EMAIL || "info@tributum.in"}>`,
        to: [toEmail],
        reply_to: email,
        subject: `New Enquiry from ${name}${interest ? ` — ${interest}` : ""}`,
        html: `
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          ${interest ? `<p><strong>Area of Interest:</strong> ${interest}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br/>")}</p>
        `,
      }),
      // 2. Auto-acknowledgement email to the client
      sendResendEmail(apiKey, {
        from: fromEmail,
        to: [email],
        subject: "Thank you for contacting Tributum Group",
        html: `
          <p>Dear ${name},</p>
          <p>Thank you for reaching out to <strong>Tributum Group</strong>. We have received your enquiry and our team will contact you shortly.</p>
          <p>Best regards,<br/>Tributum Group</p>
        `,
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email via Resend:", err);
    return NextResponse.json(
      { error: "Unable to send your enquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
