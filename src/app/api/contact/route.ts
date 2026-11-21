import { NextResponse } from "next/server";

/* Contact form endpoint.
   TODO: connect an email service (e.g. Resend, SendGrid or SMTP) to
   forward enquiries to the Group inbox. For now it validates and logs. */
export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  console.log("[contact] new enquiry", {
    name,
    email,
    company: data.company,
    phone: data.phone,
    interest: data.interest,
    message,
  });
  return NextResponse.json({ ok: true });
}
