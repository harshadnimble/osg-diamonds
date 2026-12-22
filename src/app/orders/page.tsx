"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-14">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-1">
            Order History
          </p>
          <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            My Orders
          </h1>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-[#FFFFFF] border border-[#E8E2D8] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E8E2D8]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">Order Ref</p>
                <p className="font-editorial text-2xl text-[#222222]">{order.orderNumber}</p>
              </div>
              <div className="flex items-center gap-6 text-[13px]">
                <span className="text-[#77736D]">{order.createdAt}</span>
                <span className="px-3 py-1 bg-[#F1EADF] text-[#9B7E49] text-[10px] uppercase tracking-[0.16em]">
                  {order.status}
                </span>
                <span className="font-medium text-[#222222]">{formatINR(order.totalInr)}</span>
                <Link
                  href={`/track-order?order=${order.orderNumber}`}
                  className="text-[11px] uppercase tracking-[0.18em] underline underline-offset-4 hover:text-[#B99A62]"
                >
                  Track
                </Link>
              </div>
            </div>
            <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <img src={item.image} alt={item.name} className="w-14 h-14 object-cover bg-[#F1EADF]" />
                  <div>
                    <p className="text-[13px] font-medium text-[#222222]">{item.name}</p>
                    <p className="text-[11px] text-[#77736D]">
                      Qty {item.quantity} · {item.selectedPurity} · {formatINR(item.priceInr)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
