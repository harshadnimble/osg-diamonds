"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag, X, ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

interface QuickViewModalProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.metal.color);
  const [selectedPurity, setSelectedPurity] = useState(product.metal.purity);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.ringSizes?.[2]
  );

  const wished = wishlist.includes(product.id);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#222222]/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#FAF8F3] border border-[#E8E2D8] max-w-[920px] w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
          >
            <button
              aria-label="Close quick view"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FAF8F3]/90 border border-[#E8E2D8] flex items-center justify-center text-[#222222] hover:text-[#B99A62]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#F1EADF] aspect-square md:aspect-auto md:min-h-[480px] overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 md:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#77736D]">
                  {product.collection} · {product.sku}
                </p>
                <h2 className="font-editorial text-3xl text-[#222222] mt-2 leading-tight">
                  {product.name}
                </h2>
                <p className="text-lg font-medium text-[#222222] mt-3">
                  {formatINR(product.priceInr)}
                </p>
                <p className="text-[13px] text-[#77736D] leading-relaxed mt-4">
                  {product.description}
                </p>

                {/* Metal Colour */}
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2">
                    Metal Colour: <span className="text-[#222222]">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.metal.availableColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 text-[11px] border transition-colors ${
                          selectedColor === color
                            ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                            : "border-[#E8E2D8] hover:border-[#B99A62]"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Purity */}
                <div className="mt-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2">
                    Purity
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.metal.availablePurities.map((purity) => (
                      <button
                        key={purity}
                        onClick={() => setSelectedPurity(purity)}
                        className={`px-3 py-1.5 text-[11px] border transition-colors ${
                          selectedPurity === purity
                            ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                            : "border-[#E8E2D8] hover:border-[#B99A62]"
                        }`}
                      >
                        {purity}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ring Size */}
                {product.ringSizes && (
                  <div className="mt-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2">
                      Ring Size (IND)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.ringSizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-9 h-9 text-[11px] border transition-colors ${
                            selectedSize === size
                              ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                              : "border-[#E8E2D8] hover:border-[#B99A62]"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex gap-2.5">
                  <button
                    onClick={() => {
                      addToCart(product.id, {
                        selectedColor,
                        selectedPurity,
                        selectedSize,
                      });
                      onClose();
                    }}
                    className="flex-1 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 stroke-[1.4]" /> Add to Bag
                  </button>
                  <button
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product.id)}
                    className={`w-12 border border-[#E8E2D8] flex items-center justify-center transition-colors ${
                      wished ? "text-[#B99A62] border-[#B99A62]" : "hover:border-[#222222]"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wished ? "fill-[#B99A62]" : ""}`} />
                  </button>
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#222222] hover:text-[#B99A62]"
                >
                  View Full Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
