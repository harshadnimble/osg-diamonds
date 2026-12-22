"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function CartDrawer() {
  const {
    cart,
    products,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    getCartTotals,
  } = useStore();

  const { subtotal, discount, tax, shipping, total, itemCount } = getCartTotals();

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="absolute inset-0 bg-[#222222]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-[440px] bg-[#FAF8F3] border-l border-[#E8E2D8] flex flex-col"
            aria-label="Shopping Bag Drawer"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E8E2D8] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                <h2 className="font-editorial text-2xl tracking-[0.06em]">
                  Shopping Bag{" "}
                  <span className="text-[14px] font-sans text-[#77736D]">({itemCount})</span>
                </h2>
              </div>
              <button
                aria-label="Close shopping bag"
                onClick={() => setCartDrawerOpen(false)}
                className="p-1.5 text-[#222222] hover:text-[#B99A62] transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full border border-[#E8E2D8] flex items-center justify-center mb-5">
                    <ShoppingBag className="w-6 h-6 text-[#B99A62] stroke-[1.25]" />
                  </div>
                  <p className="font-editorial text-2xl text-[#222222]">Your bag is empty</p>
                  <p className="text-[13px] text-[#77736D] mt-2 max-w-[260px]">
                    Explore timeless gold and diamond creations crafted for extraordinary moments.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="mt-7 px-7 py-3 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors"
                  >
                    Discover Collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item, idx) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${idx}`}
                        className="flex gap-4 pb-6 border-b border-[#E8E2D8]"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="w-24 h-24 bg-[#F1EADF] shrink-0 overflow-hidden"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="font-editorial text-[19px] leading-snug text-[#222222] hover:text-[#B99A62] transition-colors"
                            >
                              {product.name}
                            </Link>
                            <button
                              aria-label="Remove item"
                              onClick={() => removeFromCart(idx)}
                              className="text-[#77736D] hover:text-[#222222] p-0.5 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#77736D] mt-1 tracking-[0.04em]">
                            {item.selectedPurity} · {item.selectedColor}
                            {item.selectedSize ? ` · Size ${item.selectedSize}` : ""}
                          </p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[#E8E2D8] bg-[#FFFFFF]">
                              <button
                                aria-label="Decrease quantity"
                                onClick={() => updateCartQty(idx, item.quantity - 1)}
                                className="px-2.5 py-1.5 text-[#222222] hover:text-[#B99A62]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-[12px] min-w-[26px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                aria-label="Increase quantity"
                                onClick={() => updateCartQty(idx, item.quantity + 1)}
                                className="px-2.5 py-1.5 text-[#222222] hover:text-[#B99A62]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <p className="text-[14px] font-medium text-[#222222]">
                              {formatINR(product.priceInr * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#F1EADF] border-t border-[#E8E2D8] space-y-4">
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between text-[#77736D]">
                    <span>Subtotal</span>
                    <span className="text-[#222222]">{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#9B7E49]">
                      <span>Privilege Discount</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#77736D]">
                    <span>Estimated GST (3%)</span>
                    <span className="text-[#222222]">{formatINR(tax)}</span>
                  </div>
                  <div className="flex justify-between text-[#77736D]">
                    <span>Insured Delivery</span>
                    <span className="text-[#222222]">
                      {shipping === 0 ? "Complimentary" : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#E8E2D8] text-[15px] font-medium text-[#222222]">
                    <span>Total Payable</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-full py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-full py-3 border border-[#222222]/25 text-[#222222] text-[11px] uppercase tracking-[0.2em] text-center hover:border-[#222222] transition-colors"
                  >
                    View Full Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
