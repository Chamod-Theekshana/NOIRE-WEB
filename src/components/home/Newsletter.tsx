"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Please enter a valid email address (e.g. name@domain.com).");
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
    setEmail("");
    showToast("Your preview subscription has been recorded.");
  };

  return (
    <section className="border-y border-border bg-secondary py-[70px] max-md:py-[52px]">
      <div className="container-wide grid grid-cols-1 items-center gap-[70px] md:grid-cols-2 max-md:gap-8">
        <div>
          <p className="eyebrow">AN INVITATION, NOT JUST AN EMAIL</p>
          <h2 className="mt-2.5 font-display text-[38px] leading-[1.15] text-foreground max-md:text-[32px]">
            ENTER THE WORLD OF NOIRÉ.
          </h2>
          <p className="mt-3 max-w-[380px] text-[11px] leading-[1.9] text-muted-foreground">
            Be the first to discover exclusive releases, private collections, and fragrance stories.
          </p>
        </div>

        <div>
          {submittedEmail ? (
            <div className="border border-primary/50 bg-background/50 p-6">
              <p className="eyebrow">Thank You</p>
              <p className="mt-2 font-display text-[24px] text-foreground">
                Welcome to the world of NOIRÉ.
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Preview confirmation recorded for{" "}
                <span className="text-foreground">{submittedEmail}</span>. This frontend preview does not transmit emails to a server.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedEmail(null)}
                className="editorial-button mt-4"
              >
                <span>Register Another Address</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex items-center gap-3 border-b border-primary">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your email address"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className="w-full bg-transparent py-4 text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-2 py-4 text-[10px] font-medium uppercase tracking-[0.06em] text-foreground transition-colors hover:text-primary"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-2.5 text-[11px] text-[#ff6b6b]"
                >
                  {error}
                </p>
              )}

              <p className="mt-3 text-[9px] text-muted-foreground">
                By subscribing, you agree to our{" "}
                <Link href="/privacy" className="underline hover:text-foreground">
                  privacy policy
                </Link>
                . A little intrigue, never noise. (Frontend demo — no email sent.)
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
