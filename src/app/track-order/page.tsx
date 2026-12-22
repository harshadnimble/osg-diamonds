"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Package, Search } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

const STEPS = ["Pending", "Confirmed", "Crafting", "Shipped", "Delivered"] as const;

function TrackOrderInner() {
  const params = useSearchParams();
  const { orders } = useStore();
  const [query, setQuery] = useState(params.get("order") ?? "ELR-2026-1042");
  const [searched, setSearched] = useState(query);

  const match = orders.find(
    (o) => o.orderNumber.toLowerCase() === searched.trim().toLowerCase()
  );
  const currentStep = match ? STEPS.indexOf(match.status as (typeof STEPS)[number]) : -1;

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-14 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
            Atelier Dispatch
          </p>
          <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            Track Your Order
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearched(query);
            }}
            className="mt-8 flex max-w-md mx-auto gap-2"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. ELR-2026-1042"
              className="flex-1 bg-[#FFFFFF] border border-[#E8E2D8] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
            />
            <button
              type="submit"
              className="px-6 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.18em] inline-flex items-center gap-1.5 hover:bg-[#B99A62] transition-colors"
            >
              <Search className="w-3.5 h-3.5" /> Track
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-[900px] mx-auto px-6 py-16">
        {!match ? (
          <div className="border border-[#E8E2D8] bg-[#FFFFFF] p-12 text-center">
            <Package className="w-8 h-8 text-[#B99A62] mx-auto mb-3 stroke-[1.3]" />
            <p className="font-editorial text-2xl text-[#222222]">Order not found</p>
            <p className="text-[13px] text-[#77736D] mt-1">
              Try sample order <strong>ELR-2026-1042</strong> or <strong>ELR-2026-1049</strong>.
            </p>
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-8 md:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E2D8] pb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">Order Number</p>
                <h2 className="font-editorial text-3xl text-[#222222]">{match.orderNumber}</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">Current Status</p>
                <p className="text-[13px] uppercase tracking-[0.18em] text-[#B99A62] font-medium mt-1">
                  {match.status}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {STEPS.map((step, i) => {
                const done = i <= currentStep;
                return (
                  <div key={step} className="text-center">
                    <div
                      className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center border text-[11px] ${
                        done
                          ? "bg-[#222222] border-[#222222] text-[#FAF8F3]"
                          : "border-[#E8E2D8] text-[#77736D]"
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.12em] mt-2 text-[#222222]">
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#E8E2D8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D]">Recipient</p>
                <p className="text-[#222222] mt-1">{match.customerName}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D]">Tracking Ref</p>
                <p className="text-[#222222] mt-1">{match.trackingNumber ?? "Assigned at dispatch"}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D]">Total</p>
                <p className="text-[#222222] font-medium mt-1">{formatINR(match.totalInr)}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading order tracker...</div>}>
      <TrackOrderInner />
    </Suspense>
  );
}
