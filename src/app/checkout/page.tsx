"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import type { Order } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, products, user, appliedCoupon, getCartTotals, createOrder, showToast } =
    useStore();
  const { subtotal, discount, tax, shipping, total } = getCartTotals();

  const [fullName, setFullName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [country, setCountry] = useState("India");
  const [paymentMethod, setPaymentMethod] = useState<Order["paymentMethod"]>(
    "Razorpay (Pending Integration)"
  );
  const [submitting, setSubmitting] = useState(false);
  const [gatewayNotice, setGatewayNotice] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="max-w-[760px] mx-auto px-6 py-28 text-center">
        <h1 className="font-editorial text-4xl text-[#222222]">Your bag is empty</h1>
        <p className="text-[14px] text-[#77736D] mt-2">
          Add fine jewellery pieces before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-7 px-8 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      showToast("Invalid PIN code", "Please enter a valid 6-digit PIN code.", "error");
      return;
    }

    setSubmitting(true);
    setGatewayNotice(null);

    try {
      // Check server Razorpay readiness without ever fabricating payment success
      let paymentStatus: Order["paymentStatus"] =
        paymentMethod === "Cash on Delivery" ? "COD Scheduled" : "Demo Draft";

      if (paymentMethod !== "Cash on Delivery") {
        const res = await fetch("/api/checkout/razorpay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amountInr: total }),
        });
        const data = await res.json();
        if (!res.ok) {
          paymentStatus = "Awaiting Gateway Verification";
          setGatewayNotice(data.message ?? "Gateway not yet configured.");
        }
      }

      const items = cart
        .map((c) => {
          const p = products.find((prod) => prod.id === c.productId);
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            sku: p.sku,
            image: p.images[0],
            priceInr: p.priceInr,
            quantity: c.quantity,
            selectedColor: c.selectedColor,
            selectedPurity: c.selectedPurity,
            selectedSize: c.selectedSize,
          };
        })
        .filter(Boolean) as Order["items"];

      const created = createOrder({
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
        shippingAddress: {
          fullName,
          phone,
          line1,
          line2,
          city,
          state,
          pincode,
          country,
        },
        items,
        subtotalInr: subtotal,
        discountInr: discount,
        taxInr: tax,
        shippingInr: shipping,
        totalInr: total,
        couponCode: appliedCoupon?.code,
        paymentMethod,
        paymentStatus,
        status: "Pending",
      });

      router.push(`/order-confirmation?order=${created.orderNumber}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-12">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-1">
              Secure Acquisition
            </p>
            <h1 className="font-editorial text-4xl text-[#222222]">Checkout</h1>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
            <Lock className="w-3.5 h-3.5 text-[#B99A62]" /> Encrypted Flow
          </span>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12"
      >
        {/* Left: Form */}
        <div className="lg:col-span-7 space-y-10">
          {/* Contact & Shipping */}
          <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-7 md:p-9 space-y-5">
            <h2 className="font-editorial text-2xl text-[#222222]">Customer & Delivery Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  Full Name *
                </label>
                <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  Mobile Number *
                </label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                Email Address *
              </label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                Address Line 1 *
              </label>
              <input required value={line1} onChange={(e) => setLine1(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                Apartment / Landmark (Optional)
              </label>
              <input value={line2} onChange={(e) => setLine2(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 md:col-span-1">
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  City *
                </label>
                <input required value={city} onChange={(e) => setCity(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  State *
                </label>
                <input required value={state} onChange={(e) => setState(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  PIN Code *
                </label>
                <input required maxLength={6} value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
                  Country
                </label>
                <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-3.5 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-7 md:p-9 space-y-4">
            <h2 className="font-editorial text-2xl text-[#222222]">Payment Method</h2>
            <div className="p-4 bg-[#F1EADF] border border-[#B99A62]/40 text-[12px] text-[#222222] flex gap-3">
              <AlertCircle className="w-4 h-4 text-[#B99A62] shrink-0 mt-0.5" />
              <p>
                <strong>Honest Gateway Notice:</strong> Live payment processing activates once{" "}
                <code>RAZORPAY_KEY_ID</code> and <code>RAZORPAY_KEY_SECRET</code> are configured.
                No fake successful payments are simulated.
              </p>
            </div>
            <div className="space-y-2.5">
              {(
                [
                  "Razorpay (Pending Integration)",
                  "UPI",
                  "Card",
                  "Net Banking",
                  "Cash on Delivery",
                ] as Order["paymentMethod"][]
              ).map((method) => (
                <label
                  key={method}
                  className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                    paymentMethod === method
                      ? "border-[#222222] bg-[#FAF8F3]"
                      : "border-[#E8E2D8] hover:border-[#B99A62]"
                  }`}
                >
                  <span className="text-[13px] text-[#222222]">{method}</span>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="accent-[#B99A62]"
                  />
                </label>
              ))}
            </div>
            {gatewayNotice && <p className="text-[12px] text-[#9B7E49]">{gatewayNotice}</p>}
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="bg-[#F1EADF] border border-[#E8E2D8] p-7 md:p-8 sticky top-[110px] space-y-6">
            <h2 className="font-editorial text-2xl text-[#222222]">Order Summary</h2>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {cart.map((item, idx) => {
                const p = products.find((prod) => prod.id === item.productId);
                if (!p) return null;
                return (
                  <div key={`${item.productId}-${idx}`} className="flex gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-16 h-16 object-cover bg-[#FFFFFF] border border-[#E8E2D8]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-editorial text-lg text-[#222222] truncate">{p.name}</p>
                      <p className="text-[11px] text-[#77736D]">
                        Qty {item.quantity} · {item.selectedPurity} · {item.selectedColor}
                      </p>
                    </div>
                    <p className="text-[13px] font-medium text-[#222222]">
                      {formatINR(p.priceInr * item.quantity)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#E8E2D8] text-[13px]">
              <div className="flex justify-between text-[#77736D]">
                <span>Subtotal</span>
                <span className="text-[#222222]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#9B7E49]">
                  <span>Discount</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#77736D]">
                <span>GST (3%)</span>
                <span className="text-[#222222]">{formatINR(tax)}</span>
              </div>
              <div className="flex justify-between text-[#77736D]">
                <span>Insured Delivery</span>
                <span className="text-[#222222]">
                  {shipping === 0 ? "Complimentary" : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-4 border-t border-[#E8E2D8] text-[17px] font-medium text-[#222222]">
                <span>Total Payable</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors disabled:opacity-50"
            >
              {submitting ? "Creating Draft Order..." : "Place Draft Order"}
            </button>

            <p className="text-[11px] text-[#77736D] flex items-center justify-center gap-1.5 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B99A62]" />
              Discreet insured courier · Tamper-evident packaging
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
