"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

function OrderConfirmInner() {
  const params = useSearchParams();
  const orderNum = params.get("order");
  const { orders } = useStore();
  const order = orders.find((o) => o.orderNumber === orderNum) ?? orders[0];

  return (
    <div className="bg-[#FAF8F3] min-h-screen py-20 px-6">
      <div className="max-w-[760px] mx-auto bg-[#FFFFFF] border border-[#E8E2D8] p-9 md:p-12 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#B99A62] stroke-[1.3] mx-auto mb-5" />
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
          Order Draft Recorded
        </p>
        <h1 className="font-editorial text-4xl md:text-5xl text-[#222222]">
          Thank You, {order?.customerName ?? "Collector"}
        </h1>
        <p className="text-[14px] text-[#77736D] mt-3 max-w-lg mx-auto leading-relaxed">
          Your order reference is{" "}
          <strong className="text-[#222222]">{order?.orderNumber ?? "ELR-DEMO"}</strong>. Payment
          status is recorded as{" "}
          <strong className="text-[#222222]">
            {order?.paymentStatus ?? "Awaiting Gateway Verification"}
          </strong>
          . Live payment capture activates once Razorpay credentials are connected.
        </p>

        {order && (
          <div className="mt-8 text-left border-t border-b border-[#E8E2D8] py-6 space-y-3 text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#77736D]">Order Number</span>
              <span className="font-medium text-[#222222]">{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77736D]">Status</span>
              <span className="text-[#B99A62] uppercase tracking-[0.14em] text-[11px]">
                {order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#77736D]">Total Payable</span>
              <span className="font-medium text-[#222222]">{formatINR(order.totalInr)}</span>
            </div>
          </div>
        )}

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href={`/track-order?order=${order?.orderNumber ?? ""}`}
            className="px-7 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] inline-flex items-center gap-2 hover:bg-[#B99A62] transition-colors"
          >
            Track Order <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/shop"
            className="px-7 py-3.5 border border-[#222222]/25 text-[#222222] text-[11px] uppercase tracking-[0.2em] hover:border-[#222222]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading order confirmation...</div>}>
      <OrderConfirmInner />
    </Suspense>
  );
}
