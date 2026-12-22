"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import ProductCard from "@/components/ProductCard";

export default function CartPage() {
  const {
    cart,
    products,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    getCartTotals,
  } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const { subtotal, discount, tax, shipping, total, itemCount } = getCartTotals();
  const recommended = products.filter((p) => !cart.some((c) => c.productId === p.id)).slice(0, 4);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponMsg({ text: res.message, ok: res.success });
    if (res.success) setCouponInput("");
  };

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
            Your Selection
          </p>
          <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            Shopping Bag ({itemCount})
          </h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-14">
        {cart.length === 0 ? (
          <div className="py-24 text-center border border-[#E8E2D8] bg-[#FFFFFF]">
            <ShoppingBag className="w-8 h-8 text-[#B99A62] stroke-[1.2] mx-auto mb-4" />
            <h2 className="font-editorial text-3xl text-[#222222]">Your shopping bag is empty</h2>
            <p className="text-[13px] text-[#77736D] mt-2">
              Begin exploring our signature gold and diamond creations.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-7 px-8 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Items Table */}
            <div className="lg:col-span-8 space-y-6">
              {cart.map((item, idx) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={`${item.productId}-${idx}`}
                    className="flex flex-col sm:flex-row gap-6 pb-6 border-b border-[#E8E2D8]"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="w-full sm:w-32 aspect-square bg-[#F1EADF] overflow-hidden shrink-0"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
                            {product.sku} · {product.category}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            className="font-editorial text-2xl text-[#222222] hover:text-[#B99A62] transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-[12px] text-[#77736D] mt-1">
                            {item.selectedPurity} · {item.selectedColor}
                            {item.selectedSize ? ` · Size ${item.selectedSize}` : ""}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(idx)}
                          aria-label="Remove item"
                          className="text-[#77736D] hover:text-[#222222] p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-5">
                        <div className="inline-flex items-center border border-[#E8E2D8] bg-[#FFFFFF]">
                          <button
                            onClick={() => updateCartQty(idx, item.quantity - 1)}
                            className="px-3 py-2 hover:text-[#B99A62]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-[13px]">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQty(idx, item.quantity + 1)}
                            className="px-3 py-2 hover:text-[#B99A62]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-lg font-medium text-[#222222]">
                          {formatINR(product.priceInr * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              <Link
                href="/shop"
                className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] luxury-underline pt-2"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="bg-[#F1EADF] border border-[#E8E2D8] p-7 sticky top-[110px] space-y-6">
                <h2 className="font-editorial text-2xl text-[#222222]">Order Summary</h2>

                {/* Coupon */}
                <div>
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Privilege code (e.g. ELARA10)"
                      className="flex-1 bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[12px] outline-none focus:border-[#B99A62]"
                    />
                    <button
                      type="submit"
                      className="px-4 bg-[#222222] text-[#FAF8F3] text-[10px] uppercase tracking-[0.18em] hover:bg-[#B99A62] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                  {couponMsg && (
                    <p
                      className={`text-[11px] mt-1.5 ${
                        couponMsg.ok ? "text-[#9B7E49]" : "text-red-700"
                      }`}
                    >
                      {couponMsg.text}
                    </p>
                  )}
                  {appliedCoupon && (
                    <div className="mt-2.5 inline-flex items-center gap-2 bg-[#FAF8F3] border border-[#B99A62]/40 px-3 py-1 text-[11px]">
                      <Tag className="w-3 h-3 text-[#B99A62]" />
                      <span>{appliedCoupon.code}</span>
                      <button onClick={removeCoupon} aria-label="Remove coupon">
                        <X className="w-3 h-3 text-[#77736D]" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-[13px] pt-4 border-t border-[#E8E2D8]">
                  <div className="flex justify-between text-[#77736D]">
                    <span>Subtotal</span>
                    <span className="text-[#222222]">{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#9B7E49]">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#77736D]">
                    <span>GST (3%)</span>
                    <span className="text-[#222222]">{formatINR(tax)}</span>
                  </div>
                  <div className="flex justify-between text-[#77736D]">
                    <span>Insured Shipping</span>
                    <span className="text-[#222222]">
                      {shipping === 0 ? "Complimentary" : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-[#E8E2D8] text-[16px] font-medium text-[#222222]">
                    <span>Total Payable</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        )}

        {/* Recommended */}
        {recommended.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#E8E2D8]">
            <h2 className="font-editorial text-3xl text-[#222222] mb-10">Complete Your Wardrobe</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommended.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
