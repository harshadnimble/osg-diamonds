"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, products } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
            Saved Creations
          </p>
          <h1 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            My Wishlist ({saved.length})
          </h1>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-16">
        {saved.length === 0 ? (
          <div className="py-24 text-center border border-[#E8E2D8] bg-[#FFFFFF]">
            <Heart className="w-8 h-8 text-[#B99A62] stroke-[1.2] mx-auto mb-4" />
            <h2 className="font-editorial text-3xl text-[#222222]">Your wishlist is empty</h2>
            <p className="text-[13px] text-[#77736D] mt-2 max-w-md mx-auto">
              Save pieces you admire by selecting the heart icon on any creation.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-7 px-8 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors"
            >
              Explore Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {saved.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
