import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/catalog";

export const metadata = {
  title: "Collections",
  description: "Discover Maison Elara's signature jewellery collections.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
            Signature Stories
          </p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light text-[#222222]">
            The Collections
          </h1>
          <p className="text-[15px] text-[#77736D] mt-4 max-w-2xl leading-relaxed">
            Each Maison Elara collection explores a distinct harmony between warm precious metal,
            sculpted geometry, and luminous diamond light.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-20">
        {COLLECTIONS.map((col, idx) => (
          <div
            key={col.slug}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
              <Link href={`/shop?collection=${col.slug}`} className="group block overflow-hidden bg-[#F1EADF]">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full aspect-[4/3] object-cover luxury-zoom"
                />
              </Link>
            </div>
            <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#B99A62]">
                Collection 0{idx + 1}
              </p>
              <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
                {col.name}
              </h2>
              <p className="font-editorial text-xl text-[#77736D] italic">{col.tagline}</p>
              <p className="text-[14px] text-[#77736D] leading-relaxed max-w-lg">
                {col.description}
              </p>
              <div className="pt-2">
                <Link
                  href={`/shop?collection=${col.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
                >
                  Explore {col.name} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
