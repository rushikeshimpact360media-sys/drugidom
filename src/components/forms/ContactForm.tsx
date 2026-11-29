"use client";

import Script from "next/script";
import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui";
import { initialContactState } from "@/lib/forms/contact";
import { FormField } from "./FormField";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialContactState);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-forest/40 bg-paper p-8 text-center">
        <p className="font-serif text-h4">Thank you for your message.</p>
        <p className="mt-3 text-muted">We have received it and will reply as soon as we can.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};

  return (
    <form action={action} noValidate className="space-y-6">
      {state.status === "error" && state.message && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="border border-polish-red/50 bg-paper px-4 py-3 text-sm font-medium text-polish-red"
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Full name" name="name" autoComplete="name" required defaultValue={v.name} error={e.name} />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={v.email}
          error={e.email}
        />
      </div>
      <FormField label="Phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
      <FormField label="Message" name="message" multiline required defaultValue={v.message} error={e.message} />

      {/* Honeypot: hidden from people and screen readers, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="field-website">Website</label>
        <input id="field-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {turnstileSiteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
        </>
      )}

      <p className="text-sm text-muted">
        We use your details only to reply to your message. They are not shared or used for marketing.
      </p>

      <Button type="submit" disabled={pending} aria-disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
