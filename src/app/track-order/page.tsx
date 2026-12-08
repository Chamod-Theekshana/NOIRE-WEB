"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Package, Sparkles, Truck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

interface DemoShipment {
  orderNumber: string;
  status: string;
  estimatedArrival: string;
  itemSummary: string;
  currentStep: number;
}

const DEMO_ORDERS: Record<string, DemoShipment> = {
  "NR-2026-4819": {
    orderNumber: "NR-2026-4819",
    status: "In Transit",
    estimatedArrival: "Wednesday, Dec 10 · Insured Courier",
    itemSummary: "NOIR ABSOLU (100 ML) · Signature Coffret",
    currentStep: 2,
  },
  "NR-2026-7024": {
    orderNumber: "NR-2026-7024",
    status: "Delivered",
    estimatedArrival: "Delivered · Signed at Reception",
    itemSummary: "GOLDEN EMBER (100 ML) · Complimentary Gift Card",
    currentStep: 3,
  },
};

const TIMELINE_STEPS = [
  {
    label: "Order Confirmed",
    detail: "Your selection has been reserved at the NOIRÉ atelier.",
    icon: Check,
  },
  {
    label: "Crafted & Packaged",
    detail: "Hand-packed inside a matte-black presentation coffret.",
    icon: Sparkles,
  },
  {
    label: "In Transit",
    detail: "Dispatched via climate-conscious insured courier.",
    icon: Truck,
  },
  {
    label: "Delivered",
    detail: "Received at your destination.",
    icon: Package,
  },
];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("NR-2026-4819");
  const [email, setEmail] = useState("client@example.com");
  const [error, setError] = useState<string | null>(null);
  const [shipment, setShipment] = useState<DemoShipment | null>(
    DEMO_ORDERS["NR-2026-4819"] ?? null
  );

  const handleTrack = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = orderNumber.trim().toUpperCase();

    if (!cleaned || !email.trim()) {
      setError("Please enter both an order reference and email address.");
      return;
    }

    setError(null);
    const known = DEMO_ORDERS[cleaned];
    if (known) {
      setShipment(known);
      return;
    }

    setShipment({
      orderNumber: cleaned,
      status: "Crafted & Packaged",
      estimatedArrival: "Estimated 3–4 Business Days",
      itemSummary: "VELVET OUD (100 ML) · Demo Preview Dispatch",
      currentStep: 1,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="CLIENT CARE · DEMO"
        title="ORDER TRACKING"
        description="Enter your order reference below to inspect a live UI demonstration of NOIRÉ's shipment timeline."
        breadcrumbs={[{ label: "Order Tracking" }]}
      />

      <section className="section-pad container-wide">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Form */}
          <div>
            <p className="eyebrow mb-3">Preview Lookup</p>
            <p className="mb-6 text-[12px] leading-[1.85] text-muted-foreground">
              Try sample codes{" "}
              <button
                type="button"
                onClick={() => setOrderNumber("NR-2026-4819")}
                className="text-primary underline underline-offset-4"
              >
                NR-2026-4819
              </button>{" "}
              or{" "}
              <button
                type="button"
                onClick={() => setOrderNumber("NR-2026-7024")}
                className="text-primary underline underline-offset-4"
              >
                NR-2026-7024
              </button>
              , or enter any order number to preview the tracking interface.
            </p>

            <form onSubmit={handleTrack} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="track-order-number"
                  className="mb-2 block text-[10px] uppercase text-muted-foreground"
                >
                  Order Reference
                </label>
                <input
                  id="track-order-number"
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="NR-2026-4819"
                  className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] uppercase text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="track-email"
                  className="mb-2 block text-[10px] uppercase text-muted-foreground"
                >
                  Email Address
                </label>
                <input
                  id="track-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="w-full border border-border bg-secondary px-4 py-3.5 text-[12px] text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[11px] text-[#ff6b6b]">
                  {error}
                </p>
              )}

              <button type="submit" className="luxury-button">
                <span>Check Shipment Status</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right Timeline */}
          {shipment && (
            <div className="border border-border bg-secondary p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
                <div>
                  <p className="eyebrow">Order {shipment.orderNumber}</p>
                  <h2 className="mt-1.5 font-display text-[32px] text-foreground">
                    {shipment.status}
                  </h2>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {shipment.itemSummary}
                  </p>
                </div>
                <span className="border border-primary/60 px-3 py-1.5 text-[10px] uppercase text-primary">
                  Demo Status
                </span>
              </div>

              <p className="mt-5 text-[11px] text-muted-foreground">
                Delivery Estimate:{" "}
                <span className="text-foreground">{shipment.estimatedArrival}</span>
              </p>

              <ol className="mt-7 space-y-6">
                {TIMELINE_STEPS.map((step, index) => {
                  const completed = index <= shipment.currentStep;
                  const Icon = step.icon;
                  return (
                    <li key={step.label} className="flex items-start gap-4">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                          completed
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.35} />
                      </div>
                      <div>
                        <p
                          className={`text-[12px] uppercase tracking-[0.04em] ${
                            completed ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
