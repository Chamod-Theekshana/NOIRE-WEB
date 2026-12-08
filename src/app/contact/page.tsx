"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/ui/PageHeader";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Fragrance Consultation");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and message.");
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please provide a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
    showToast("Your inquiry preview has been recorded.");
  };

  return (
    <>
      <PageHeader
        eyebrow="CLIENT CONCIERGE"
        title="A CONVERSATION BEGINS."
        description="Whether seeking a private fragrance consultation or order assistance, our concierge is at your service."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-pad container-wide">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            {submitted ? (
              <div className="border border-primary/50 bg-secondary p-8">
                <p className="eyebrow">Inquiry Received (Preview)</p>
                <h2 className="mt-2 font-display text-[32px] text-foreground">
                  Thank you, {name}.
                </h2>
                <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
                  Your message regarding <span className="text-foreground">{subject}</span> has been validated in this frontend demonstration. No email was transmitted to a backend server.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="editorial-button mt-6"
                >
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[10px] uppercase text-muted-foreground"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alexandra Moreau"
                    className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[10px] uppercase text-muted-foreground"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexandra@example.com"
                    className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-[10px] uppercase text-muted-foreground"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="Fragrance Consultation">Fragrance Consultation</option>
                    <option value="Order & Delivery Inquiry">Order &amp; Delivery Inquiry</option>
                    <option value="Private Collection Access">Private Collection Access</option>
                    <option value="Press & Partnerships">Press &amp; Partnerships</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[10px] uppercase text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How may our atelier assist you?"
                    className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[11px] text-[#ff6b6b]">
                    {error}
                  </p>
                )}

                <button type="submit" className="luxury-button">
                  <span>Send Inquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-8 border border-border bg-secondary p-8 h-fit">
            <div>
              <p className="eyebrow">Atelier Details</p>
              <h2 className="mt-2 font-display text-[30px] text-foreground">
                CLIENT CARE
              </h2>
            </div>

            <div className="space-y-5 text-[12px] text-muted-foreground">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="text-foreground">Concierge Correspondence</p>
                  <p className="mt-0.5">concierge@noire-parfums.example</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="text-foreground">Hours of Service</p>
                  <p className="mt-0.5">Monday – Friday, 09:00 – 18:00 CET</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.25} />
                <div>
                  <p className="text-foreground">Maison NOIRÉ</p>
                  <p className="mt-0.5">24 Rue Saint-Honoré, 75001 Paris</p>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="eyebrow mb-3 text-[9px]">Helpful Resources</p>
              <div className="flex flex-col gap-2 text-[11px] text-muted-foreground">
                <Link href="/shipping-returns" className="hover:text-primary">
                  Shipping &amp; Returns Policy →
                </Link>
                <Link href="/faq" className="hover:text-primary">
                  Frequently Asked Questions →
                </Link>
                <Link href="/track-order" className="hover:text-primary">
                  Order Tracking Demonstration →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
