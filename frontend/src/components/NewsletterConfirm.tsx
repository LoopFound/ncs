"use client";

import Link from "next/link";
import { useState } from "react";
import { updateNewsletterSubscription, type NewsletterAction } from "@/lib/api";

const COPY = {
  confirm: {
    title: "Join The Silk Circle",
    body: "Confirm that you'd like to receive previews of new weaves and showroom invitations.",
    button: "Confirm Subscription",
    done: "Thank you. Your subscription is confirmed.",
  },
  unsubscribe: {
    title: "Unsubscribe",
    body: "You will no longer receive The Silk Circle newsletter.",
    button: "Unsubscribe",
    done: "You have been unsubscribed.",
  },
} as const;

const ctaClass =
  "inline-block px-8 py-3.5 bg-[var(--navy)] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-colors disabled:opacity-60";

// Needs a click on purpose: email scanners open links, and must not confirm or cancel for the reader.
export default function NewsletterConfirm({ token, action }: { token: string; action: NewsletterAction }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const copy = COPY[action];

  const submit = async () => {
    setState("sending");
    setError(null);
    const result = await updateNewsletterSubscription(token, action);
    if (result.ok) {
      setState("done");
    } else {
      setError(result.error);
      setState("idle");
    }
  };

  return (
    <div className="pt-header pb-24 min-h-[70vh] flex items-center justify-center px-5">
      <div className="text-center max-w-md p-8 bg-white rounded-xl border border-[var(--border)] shadow-xs">
        <h1 className="font-serif text-3xl text-[var(--navy)] mb-3">{copy.title}</h1>
        <p role="status" className="text-sm text-[var(--text-muted)] mb-6">
          {!token ? "This link is incomplete. Please open it again from your email." : state === "done" ? copy.done : copy.body}
        </p>
        {error && <p role="alert" className="text-sm text-[var(--maroon)] mb-6">{error}</p>}
        {token && state !== "done" ? (
          <button type="button" onClick={submit} disabled={state === "sending"} className={ctaClass}>
            {state === "sending" ? "Please Wait..." : copy.button}
          </button>
        ) : (
          <Link href="/shop" className={ctaClass}>Explore Sarees</Link>
        )}
      </div>
    </div>
  );
}
