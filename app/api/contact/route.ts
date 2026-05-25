import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "spectramediabots@gmail.com";

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(20).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
  sourcePage: z.string().optional(),
});

async function sendViaResend(data: z.infer<typeof contactSchema>) {
  if (!process.env.RESEND_API_KEY) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "CSRDReport <noreply@csrdreport.fr>",
      to: [CONTACT_TO_EMAIL],
      subject: `[Contact] ${data.subject ?? "Nouveau message"} — ${data.name}`,
      html: `<h2>Nouveau message de contact</h2>
<p><strong>Nom:</strong> ${data.name}</p>
<p><strong>Email:</strong> ${data.email}</p>
${data.phone ? `<p><strong>Téléphone:</strong> ${data.phone}</p>` : ""}
${data.subject ? `<p><strong>Sujet:</strong> ${data.subject}</p>` : ""}
<p><strong>Message:</strong></p>
<p>${data.message.replace(/\n/g, "<br>")}</p>`,
    }),
  });
  return res.ok;
}

async function sendViaBrevo(data: z.infer<typeof contactSchema>) {
  if (!process.env.BREVO_API_KEY) return false;
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "CSRDReport", email: "noreply@csrdreport.fr" },
      to: [{ email: CONTACT_TO_EMAIL }],
      subject: `[Contact] ${data.subject ?? "Nouveau message"} — ${data.name}`,
      htmlContent: `<p>${data.message}</p>`,
    }),
  });
  return res.ok;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const validated = contactSchema.safeParse(body);
  if (!validated.success) {
    return NextResponse.json(
      { error: "Données invalides", fields: validated.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const data = validated.data;

  // Try email providers in order
  const sentViaResend = await sendViaResend(data);
  if (!sentViaResend) {
    await sendViaBrevo(data);
  }

  // Always save to DB if available
  if (process.env.DATABASE_URL) {
    try {
      const { db } = await import("@/lib/db");
      const { contacts } = await import("@/db/schema");
      await db.insert(contacts).values({
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        sourcePage: data.sourcePage ?? "/contact",
      });
    } catch {
      // DB save is best-effort
    }
  }

  if (!sentViaResend && !process.env.BREVO_API_KEY && !process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Aucun service email configuré" },
      { status: 503 }
    );
  }

  return NextResponse.json({ success: true });
}
