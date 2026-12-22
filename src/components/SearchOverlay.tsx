"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

const POPULAR_SEARCHES = [
  "Solitaire Ring",
  "Tennis Necklace",
  "Emerald Cut",
  "Pear Drops",
  "18K Gold Bangle",
  "Lab-Grown",
];

export default function SearchOverlay() {
  const { products, searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>(["Engagement Rings", "Tennis Bracelet"]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.diamond?.shape.toLowerCase().includes(q) ||
        p.diamond?.diamondType.toLowerCase().includes(q)
    );
  }, [products, query]);

  const commitRecent = (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecent((prev) => [cleaned, ...prev.filter((r) => r !== cleaned)].slice(0, 5));
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-[90]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#222222]/50 backdrop-blur-[3px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#FAF8F3] border-b border-[#E8E2D8] max-h-[88vh] overflow-y-auto"
          >
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-10">
              <div className="flex items-center justify-between gap-4 border-b border-[#222222] pb-4">
                <Search className="w-5 h-5 text-[#77736D] stroke-[1.5]" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitRecent(query);
                  }}
                  placeholder="Search by piece, SKU, collection, or diamond shape..."
                  className="flex-1 bg-transparent font-editorial text-2xl md:text-3xl text-[#222222] placeholder:text-[#77736D]/60 outline-none"
                />
                <button
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-[#222222] hover:text-[#B99A62]"
                >
                  <X className="w-6 h-6 stroke-[1.3]" />
                </button>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mr-1">
                    Popular:
                  </span>
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setQuery(term);
                        commitRecent(term);
                      }}
                      className="text-[12px] px-3 py-1 border border-[#E8E2D8] hover:border-[#B99A62] hover:text-[#B99A62] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
                {recent.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mr-1">
                      Recent:
                    </span>
                    {recent.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="text-[12px] text-[#77736D] hover:text-[#222222] underline underline-offset-4"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Live Results */}
              <div className="mt-10">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#77736D]">
                    {query.trim()
                      ? `${results.length} creation${results.length === 1 ? "" : "s"} found`
                      : "Curated Suggestions"}
                  </p>
                  <Link
                    href={query.trim() ? `/shop?search=${encodeURIComponent(query)}` : "/shop"}
                    onClick={() => setSearchOpen(false)}
                    className="text-[11px] uppercase tracking-[0.18em] text-[#222222] hover:text-[#B99A62] flex items-center gap-1"
                  >
                    View Catalogue <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {results.length === 0 ? (
                  <div className="py-12 text-center border border-[#E8E2D8] bg-[#F1EADF]/50">
                    <p className="font-editorial text-2xl text-[#222222]">
                      No creations match &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-[13px] text-[#77736D] mt-2">
                      Try searching for a category like Rings, Necklaces, or a SKU such as ELR-RG-101.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {results.slice(0, 8).map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/products/${prod.slug}`}
                        onClick={() => {
                          commitRecent(prod.name);
                          setSearchOpen(false);
                        }}
                        className="group block"
                      >
                        <div className="aspect-square bg-[#F1EADF] overflow-hidden">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-full h-full object-cover luxury-zoom"
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D] mt-3">
                          {prod.category} · {prod.sku}
                        </p>
                        <p className="font-editorial text-lg text-[#222222] group-hover:text-[#B99A62] transition-colors leading-snug mt-0.5">
                          {prod.name}
                        </p>
                        <p className="text-[13px] text-[#222222] mt-1">
                          {formatINR(prod.priceInr)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
