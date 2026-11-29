type Email = { subject: string; text: string; replyTo?: string };

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}

/** Sends a plain-text email through the Resend HTTP API (no SDK dependency). */
export async function sendEmail({ subject, text, replyTo }: Email): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
        subject,
        text,
        reply_to: replyTo,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
