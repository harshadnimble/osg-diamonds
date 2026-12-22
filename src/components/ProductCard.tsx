"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import QuickViewModal from "@/components/QuickViewModal";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [quickOpen, setQuickOpen] = useState(false);
  const wished = wishlist.includes(product.id);
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] ?? product.images[0];

  return (
    <>
      <article className="group flex flex-col">
        <div className="relative aspect-[4/5] bg-[#F1EADF] overflow-hidden">
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            <img
              src={primaryImg}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
            />
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              className="w-full h-full object-cover absolute inset-0 opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
            />
          </Link>

          {/* Subtle Labels */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
            {product.isNew && (
              <span className="bg-[#FAF8F3]/95 text-[#222222] text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 border border-[#E8E2D8]">
                New
              </span>
            )}
            {product.isBestseller && !product.isNew && (
              <span className="bg-[#222222]/90 text-[#FAF8F3] text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                Bestseller
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F3]/90 backdrop-blur-sm flex items-center justify-center border border-[#E8E2D8] transition-colors ${
              wished ? "text-[#B99A62]" : "text-[#222222] hover:text-[#B99A62]"
            }`}
          >
            <Heart className={`w-4 h-4 stroke-[1.4] ${wished ? "fill-[#B99A62]" : ""}`} />
          </button>

          {/* Hover Quick Actions */}
          <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={() => setQuickOpen(true)}
              className="bg-[#FAF8F3]/95 text-[#222222] border border-[#E8E2D8] py-2.5 text-[10px] uppercase tracking-[0.16em] flex items-center justify-center gap-1.5 hover:bg-[#FFFFFF] transition-colors"
            >
              <Eye className="w-3.5 h-3.5 stroke-[1.4]" /> Quick View
            </button>
            <button
              onClick={() => addToCart(product.id)}
              className="bg-[#222222] text-[#FAF8F3] py-2.5 text-[10px] uppercase tracking-[0.16em] flex items-center justify-center gap-1.5 hover:bg-[#B99A62] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.4]" /> Add
            </button>
          </div>
        </div>

        {/* Product Meta */}
        <div className="pt-4 flex flex-col flex-1">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
            {product.category}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="font-editorial text-[21px] leading-snug text-[#222222] mt-1 group-hover:text-[#B99A62] transition-colors"
          >
            {product.name}
          </Link>
          <p className="text-[12px] text-[#77736D] mt-0.5 line-clamp-1">{product.subtitle}</p>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-[14px] font-medium text-[#222222]">
              {formatINR(product.priceInr)}
            </span>
            {product.compareAtPriceInr && (
              <span className="text-[12px] text-[#77736D] line-through">
                {formatINR(product.compareAtPriceInr)}
              </span>
            )}
          </div>
        </div>
      </article>

      <QuickViewModal
        product={product}
        open={quickOpen}
        onClose={() => setQuickOpen(false)}
      />
    </>
  );
}
