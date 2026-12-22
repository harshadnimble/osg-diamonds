"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";
import { COLLECTIONS } from "@/data/catalog";

interface CatalogueViewProps {
  title: string;
  eyebrow?: string;
  description?: string;
  bannerImage?: string;
  presetCategory?: string;
  presetCollection?: string;
  presetFilter?: "new" | "bestseller" | "gold" | "diamond" | "engagement" | "wedding" | "mens";
  initialDiamondType?: string;
  initialSearch?: string;
}

const PRICE_RANGES = [
  { id: "under-5k", label: "Under ₹5,000", min: 0, max: 5000 },
  { id: "5k-10k", label: "₹5,000–₹10,000", min: 5000, max: 10000 },
  { id: "10k-25k", label: "₹10,000–₹25,000", min: 10000, max: 25000 },
  { id: "25k-50k", label: "₹25,000–₹50,000", min: 25000, max: 50000 },
  { id: "50k-1l", label: "₹50,000–₹1,00,000", min: 50000, max: 100000 },
  { id: "above-1l", label: "Above ₹1,00,000", min: 100000, max: Infinity },
];

export default function CatalogueView({
  title,
  eyebrow = "The Collection",
  description,
  bannerImage,
  presetCategory,
  presetCollection,
  presetFilter,
  initialDiamondType = "",
  initialSearch = "",
}: CatalogueViewProps) {
  const { products } = useStore();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [priceBand, setPriceBand] = useState<string>("");
  const [category, setCategory] = useState<string>(presetCategory ?? "");
  const [metalType, setMetalType] = useState<string>("");
  const [purity, setPurity] = useState<string>("");
  const [diamondType, setDiamondType] = useState<string>(initialDiamondType);
  const [diamondShape, setDiamondShape] = useState<string>("");
  const [diamondClarity, setDiamondClarity] = useState<string>("");
  const [collection, setCollection] = useState<string>(presetCollection ?? "");
  const [occasion, setOccasion] = useState<string>("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    let list = [...products];

    if (presetFilter === "new") list = list.filter((p) => p.isNew);
    if (presetFilter === "bestseller") list = list.filter((p) => p.isBestseller);
    if (presetFilter === "gold") {
      list = list.filter((p) => p.metal.metalType === "Gold" || p.metal.metalType === "Rose Gold");
    }
    if (presetFilter === "diamond") list = list.filter((p) => Boolean(p.diamond));
    if (presetFilter === "engagement") list = list.filter((p) => p.categorySlug === "engagement-rings");
    if (presetFilter === "wedding") {
      list = list.filter(
        (p) => p.categorySlug === "wedding-collection" || p.occasions.includes("Wedding") || p.occasions.includes("Bridal")
      );
    }
    if (presetFilter === "mens") list = list.filter((p) => p.categorySlug === "mens-jewellery");

    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      );
    }

    if (priceBand) {
      const band = PRICE_RANGES.find((r) => r.id === priceBand);
      if (band) list = list.filter((p) => p.priceInr >= band.min && p.priceInr < band.max);
    }
    if (category) list = list.filter((p) => p.categorySlug === category);
    if (metalType) list = list.filter((p) => p.metal.metalType === metalType);
    if (purity) list = list.filter((p) => p.metal.purity === purity);
    if (diamondType) list = list.filter((p) => p.diamond?.diamondType === diamondType);
    if (diamondShape) list = list.filter((p) => p.diamond?.shape === diamondShape);
    if (diamondClarity) list = list.filter((p) => p.diamond?.clarity === diamondClarity);
    if (collection) list = list.filter((p) => p.collectionSlug === collection);
    if (occasion) list = list.filter((p) => p.occasions.includes(occasion));
    if (inStockOnly) list = list.filter((p) => p.inStock && p.stockQty > 0);

    switch (sortBy) {
      case "newest":
        list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
        break;
      case "price-asc":
        list.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case "bestselling":
        list.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }

    return list;
  }, [
    products,
    presetFilter,
    searchTerm,
    priceBand,
    category,
    metalType,
    purity,
    diamondType,
    diamondShape,
    diamondClarity,
    collection,
    occasion,
    inStockOnly,
    sortBy,
  ]);

  const activeChips = [
    priceBand && { key: "price", label: PRICE_RANGES.find((r) => r.id === priceBand)?.label ?? priceBand, clear: () => setPriceBand("") },
    category && !presetCategory && { key: "cat", label: category, clear: () => setCategory("") },
    metalType && { key: "metal", label: metalType, clear: () => setMetalType("") },
    purity && { key: "purity", label: purity, clear: () => setPurity("") },
    diamondType && { key: "dtype", label: `${diamondType} Diamond`, clear: () => setDiamondType("") },
    diamondShape && { key: "dshape", label: `${diamondShape} Cut`, clear: () => setDiamondShape("") },
    diamondClarity && { key: "dclarity", label: `Clarity ${diamondClarity}`, clear: () => setDiamondClarity("") },
    collection && !presetCollection && { key: "col", label: COLLECTIONS.find((c) => c.slug === collection)?.name ?? collection, clear: () => setCollection("") },
    occasion && { key: "occ", label: occasion, clear: () => setOccasion("") },
    inStockOnly && { key: "stock", label: "In Stock", clear: () => setInStockOnly(false) },
    searchTerm.trim() && { key: "search", label: `"${searchTerm}"`, clear: () => setSearchTerm("") },
  ].filter(Boolean) as Array<{ key: string; label: string; clear: () => void }>;

  const clearAll = () => {
    setPriceBand("");
    if (!presetCategory) setCategory("");
    setMetalType("");
    setPurity("");
    setDiamondType("");
    setDiamondShape("");
    setDiamondClarity("");
    if (!presetCollection) setCollection("");
    setOccasion("");
    setInStockOnly(false);
    setSearchTerm("");
  };

  const renderFilterGroups = () => (
    <div className="space-y-7 text-[13px]">
      {/* Price */}
      <div>
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Price</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="priceBand"
                checked={priceBand === range.id}
                onChange={() => setPriceBand(priceBand === range.id ? "" : range.id)}
                className="accent-[#B99A62]"
              />
              <span className="text-[#222222] group-hover:text-[#B99A62] transition-colors">
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Metal */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Metal Type</h3>
        <div className="flex flex-wrap gap-2">
          {["Gold", "Rose Gold", "White Gold", "Platinum"].map((m) => (
            <button
              key={m}
              onClick={() => setMetalType(metalType === m ? "" : m)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                metalType === m
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Gold Purity */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Purity</h3>
        <div className="flex flex-wrap gap-2">
          {["18K", "22K", "950 Platinum"].map((p) => (
            <button
              key={p}
              onClick={() => setPurity(purity === p ? "" : p)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                purity === p
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Diamond Type */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Diamond Origin</h3>
        <div className="flex flex-wrap gap-2">
          {["Natural", "Lab-Grown"].map((dt) => (
            <button
              key={dt}
              onClick={() => setDiamondType(diamondType === dt ? "" : dt)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                diamondType === dt
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {dt}
            </button>
          ))}
        </div>
      </div>

      {/* Diamond Shape */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Diamond Shape</h3>
        <div className="flex flex-wrap gap-2">
          {["Round", "Emerald", "Oval", "Pear", "Radiant"].map((sh) => (
            <button
              key={sh}
              onClick={() => setDiamondShape(diamondShape === sh ? "" : sh)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                diamondShape === sh
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {sh}
            </button>
          ))}
        </div>
      </div>

      {/* Clarity */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Clarity</h3>
        <div className="flex flex-wrap gap-2">
          {["VVS1", "VVS2", "VS1"].map((cl) => (
            <button
              key={cl}
              onClick={() => setDiamondClarity(diamondClarity === cl ? "" : cl)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                diamondClarity === cl
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {cl}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#77736D] mb-3">Occasion</h3>
        <div className="flex flex-wrap gap-2">
          {["Engagement", "Wedding", "Anniversary", "Daily Wear", "Evening", "Gifting"].map((occ) => (
            <button
              key={occ}
              onClick={() => setOccasion(occasion === occ ? "" : occ)}
              className={`px-3 py-1.5 text-[11px] border transition-colors ${
                occasion === occ
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] hover:border-[#B99A62]"
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-6 border-t border-[#E8E2D8]">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#B99A62]"
          />
          <span className="text-[12px] text-[#222222]">Ready to ship only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Header Banner */}
      <section className="relative bg-[#F1EADF] border-b border-[#E8E2D8] overflow-hidden">
        {bannerImage && (
          <>
            <img
              src={bannerImage}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F1EADF] via-[#F1EADF]/90 to-[#F1EADF]/70" />
          </>
        )}
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 py-14 md:py-20">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">{eyebrow}</p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light text-[#222222]">{title}</h1>
          {description && (
            <p className="text-[14px] md:text-[15px] text-[#77736D] mt-4 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </section>

      {/* Toolbar */}
      <div className="border-b border-[#E8E2D8] bg-[#FAF8F3] sticky top-[72px] z-30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#E8E2D8] text-[11px] uppercase tracking-[0.16em]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
            </button>
            <p className="text-[12px] text-[#77736D]">
              <span className="text-[#222222] font-medium">{filtered.length}</span> creation
              {filtered.length === 1 ? "" : "s"} ·{" "}
              <span className="text-[11px]">Demo Catalogue</span>
            </p>
          </div>

          <div className="relative flex items-center">
            <label htmlFor="sort-select" className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-[#77736D] mr-2.5">
              Sort
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-transparent border border-[#E8E2D8] pl-3 pr-8 py-2 text-[12px] text-[#222222] outline-none focus:border-[#B99A62] cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="bestselling">Bestselling</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 pointer-events-none text-[#77736D]" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-14 flex gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-[250px] shrink-0">
          <div className="sticky top-[156px] max-h-[calc(100vh-180px)] overflow-y-auto pr-3">
            {renderFilterGroups()}
          </div>
        </aside>

        {/* Grid Area */}
        <div className="flex-1 min-w-0">
          {/* Active Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F1EADF] border border-[#E8E2D8] text-[11px] text-[#222222] hover:border-[#B99A62] transition-colors"
                >
                  {chip.label} <X className="w-3 h-3" />
                </button>
              ))}
              <button
                onClick={clearAll}
                className="text-[11px] uppercase tracking-[0.16em] text-[#77736D] hover:text-[#222222] underline underline-offset-4 ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="py-24 text-center border border-[#E8E2D8] bg-[#F1EADF]/40">
              <p className="font-editorial text-3xl text-[#222222]">No matching creations</p>
              <p className="text-[13px] text-[#77736D] mt-2">
                Adjust or clear your selected filters to view our full catalogue.
              </p>
              <button
                onClick={clearAll}
                className="mt-6 px-7 py-3 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
                {filtered.slice(0, visibleCount).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
              {filtered.length > visibleCount && (
                <div className="mt-14 text-center">
                  <button
                    onClick={() => setVisibleCount((c) => c + 9)}
                    className="px-10 py-3.5 border border-[#222222] text-[#222222] text-[11px] uppercase tracking-[0.22em] hover:bg-[#222222] hover:text-[#FAF8F3] transition-colors"
                  >
                    Load More Creations
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[85] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-[#222222]/45"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-0 bottom-0 w-[86%] max-w-[340px] bg-[#FAF8F3] flex flex-col"
            >
              <div className="px-6 py-5 border-b border-[#E8E2D8] flex items-center justify-between">
                <span className="font-editorial text-2xl">Filter Catalogue</span>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">{renderFilterGroups()}</div>
              <div className="p-5 border-t border-[#E8E2D8] grid grid-cols-2 gap-3 bg-[#F1EADF]">
                <button
                  onClick={clearAll}
                  className="py-3 border border-[#222222]/30 text-[11px] uppercase tracking-[0.18em]"
                >
                  Clear
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="py-3 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.18em]"
                >
                  Show {filtered.length}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
