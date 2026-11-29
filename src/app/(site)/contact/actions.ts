"use server";

import { headers } from "next/headers";
import { sendEmail } from "@/lib/email/send";
import { contactSchema, type ContactField, type ContactFormState } from "@/lib/forms/contact";
import { isRateLimited } from "@/lib/forms/rate-limit";
import { verifyTurnstile } from "@/lib/forms/turnstile";

const FIELDS: ContactField[] = ["name", "email", "phone", "message"];

export async function submitContact(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<
    ContactField,
    string
  >;

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "unknown";

  if (isRateLimited(`contact:${ip}`)) {
    return { status: "error", message: "Too many messages from your connection. Please try again later.", values };
  }

  const human = await verifyTurnstile(formData.get("cf-turnstile-response") as string | null, ip);
  if (!human) {
    return { status: "error", message: "We could not verify the security check. Please try again.", values };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: ContactFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const { name, email, phone, message } = parsed.data;
  const sent = await sendEmail({
    subject: `Website enquiry from ${name}`,
    replyTo: email,
    text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "Not given"}`, "", message].join("\n"),
  });

  if (!sent) {
    return {
      status: "error",
      message: "Sorry, your message could not be sent right now. Please try again later.",
      values,
    };
  }

  return { status: "success" };
}
