"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Maximize2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { checkPincodeDelivery, formatINR } from "@/lib/format";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const {
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    recentlyViewed,
    addRecentlyViewed,
  } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === params.slug),
    [products, params.slug]
  );

  const [activeImg, setActiveImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedPurity, setSelectedPurity] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pinResult, setPinResult] = useState<ReturnType<typeof checkPincodeDelivery> | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string>("details");

  useEffect(() => {
    if (product) {
      setSelectedColor(product.metal.color);
      setSelectedPurity(product.metal.purity);
      setSelectedSize(product.ringSizes?.[2] ?? "");
      setActiveImg(0);
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="max-w-[900px] mx-auto px-6 py-28 text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-3">
          Archive Lookup
        </p>
        <h1 className="font-editorial text-4xl text-[#222222]">Creation Not Found</h1>
        <p className="text-[14px] text-[#77736D] mt-3">
          This piece may have moved or been withdrawn from the archive.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-8 px-8 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]"
        >
          Return to Catalogue
        </Link>
      </div>
    );
  }

  const wished = wishlist.includes(product.id);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);
  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setPinResult(checkPincodeDelivery(pincode));
  };

  const handleAddToBag = () => {
    addToCart(product.id, {
      quantity: qty,
      selectedColor: selectedColor || product.metal.color,
      selectedPurity: (selectedPurity || product.metal.purity) as typeof product.metal.purity,
      selectedSize: selectedSize || undefined,
    });
  };

  const handleBuyNow = () => {
    addToCart(product.id, {
      quantity: qty,
      selectedColor: selectedColor || product.metal.color,
      selectedPurity: (selectedPurity || product.metal.purity) as typeof product.metal.purity,
      selectedSize: selectedSize || undefined,
      openDrawer: false,
    });
    router.push("/checkout");
  };

  const accordions = [
    {
      id: "details",
      title: "Product Details",
      content: (
        <div className="space-y-2 text-[13px] text-[#77736D] leading-relaxed">
          <p>{product.description}</p>
          <p className="text-[12px] pt-2">
            SKU: <span className="text-[#222222]">{product.sku}</span> · Collection:{" "}
            <span className="text-[#222222]">{product.collection}</span>
          </p>
        </div>
      ),
    },
    ...(product.diamond
      ? [
          {
            id: "diamond",
            title: "Diamond Specifications",
            content: (
              <div className="grid grid-cols-2 gap-3 text-[13px]">
                {[
                  ["Origin", product.diamond.diamondType],
                  ["Total Carat", `${product.diamond.totalCarat} ct`],
                  ["Shape", product.diamond.shape],
                  ["Cut Grade", product.diamond.cut],
                  ["Colour", product.diamond.color],
                  ["Clarity", product.diamond.clarity],
                  ["Stone Count", `${product.diamond.stoneCount}`],
                ].map(([label, val]) => (
                  <div key={label} className="border-b border-[#E8E2D8] pb-2">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D]">
                      {label}
                    </p>
                    <p className="text-[#222222] mt-0.5">{val}</p>
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    {
      id: "metal",
      title: "Metal & Pricing Breakdown",
      content: (
        <div className="grid grid-cols-2 gap-3 text-[13px]">
          {[
            ["Metal Type", product.metal.metalType],
            ["Purity", product.metal.purity],
            ["Approx. Weight", `${product.metal.weightGrams} g`],
            ["Making Charges", formatINR(product.metal.makingChargesInr)],
            ["Applicable GST", `${product.metal.taxRatePercent}%`],
          ].map(([label, val]) => (
            <div key={label} className="border-b border-[#E8E2D8] pb-2">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D]">{label}</p>
              <p className="text-[#222222] mt-0.5">{val}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "certification",
      title: "Certification & Transparency",
      content: (
        <p className="text-[13px] text-[#77736D] leading-relaxed">
          {product.diamond?.certificationNote ??
            "Demonstration listing. Verified hallmarking or laboratory grading documentation must be supplied by the merchant with live inventory."}
        </p>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & Delivery",
      content: (
        <p className="text-[13px] text-[#77736D] leading-relaxed">
          Complimentary insured delivery on orders above ₹25,000 across India. Every piece ships
          in discreet, tamper-evident Maison Elara presentation packaging requiring signature upon
          receipt.
        </p>
      ),
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      content: (
        <p className="text-[13px] text-[#77736D] leading-relaxed">
          Unworn creations in original sealed condition with accompanying tags and documentation
          are eligible for return or exchange within 14 days of delivery, subject to inspection.
        </p>
      ),
    },
    {
      id: "care",
      title: "Jewellery Care",
      content: (
        <p className="text-[13px] text-[#77736D] leading-relaxed">
          Store each creation individually inside its soft suede pouch. Avoid direct contact with
          perfumes, harsh soaps, and chlorinated water. Clean gently with a lint-free cloth and
          lukewarm water.
        </p>
      ),
    },
  ];

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#77736D] overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-[#222222]">Home</Link>
        <ChevronRight className="w-3 h-3 shrink-0" />
        <Link href={`/${product.categorySlug}`} className="hover:text-[#222222]">
          {product.category}
        </Link>
        <ChevronRight className="w-3 h-3 shrink-0" />
        <span className="text-[#222222]">{product.name}</span>
      </div>

      {/* Main Split Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] bg-[#F1EADF] overflow-hidden group">
            <img
              src={product.images[activeImg] ?? product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            />
            <button
              aria-label="Open fullscreen image viewer"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 bg-[#FAF8F3]/90 border border-[#E8E2D8] px-3 py-2 text-[10px] uppercase tracking-[0.16em] flex items-center gap-1.5 hover:bg-[#FFFFFF]"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Zoom
            </button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                onClick={() => setActiveImg(i)}
                className={`aspect-square bg-[#F1EADF] overflow-hidden border transition-colors ${
                  activeImg === i ? "border-[#222222]" : "border-[#E8E2D8] opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`${product.name} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details & Purchase */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[110px]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">
              {product.collection} · Demo Listing
            </p>
            <h1 className="font-editorial text-4xl md:text-[42px] leading-[1.1] text-[#222222] mt-2">
              {product.name}
            </h1>
            <p className="text-[12px] text-[#77736D] mt-2 tracking-[0.08em]">
              SKU: {product.sku} · {product.subtitle}
            </p>

            <div className="flex items-baseline gap-3 mt-5 pb-5 border-b border-[#E8E2D8]">
              <span className="text-2xl font-medium text-[#222222]">
                {formatINR(product.priceInr)}
              </span>
              {product.compareAtPriceInr && (
                <span className="text-[15px] text-[#77736D] line-through">
                  {formatINR(product.compareAtPriceInr)}
                </span>
              )}
              <span className="text-[11px] text-[#77736D]">(excl. 3% GST)</span>
            </div>

            <p className="text-[14px] text-[#77736D] leading-relaxed mt-5">
              {product.description}
            </p>

            {/* Metal Colour */}
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2.5">
                Metal Colour: <span className="text-[#222222]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.metal.availableColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-[12px] border transition-colors ${
                      selectedColor === color
                        ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                        : "border-[#E8E2D8] bg-[#FFFFFF] hover:border-[#B99A62]"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Purity */}
            <div className="mt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2.5">
                Gold / Metal Purity
              </p>
              <div className="flex flex-wrap gap-2">
                {product.metal.availablePurities.map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPurity(p)}
                    className={`px-4 py-2 text-[12px] border transition-colors ${
                      selectedPurity === p
                        ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                        : "border-[#E8E2D8] bg-[#FFFFFF] hover:border-[#B99A62]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Ring Size */}
            {product.ringSizes && (
              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] mb-2.5">
                  Ring Size (IND)
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.ringSizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-10 h-10 text-[12px] border transition-colors ${
                        selectedSize === s
                          ? "border-[#222222] bg-[#222222] text-[#FAF8F3]"
                          : "border-[#E8E2D8] bg-[#FFFFFF] hover:border-[#B99A62]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & CTAs */}
            <div className="mt-7 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E8E2D8] bg-[#FFFFFF] h-[52px]">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full hover:text-[#B99A62]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-[13px]">{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3.5 h-full hover:text-[#B99A62]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                onClick={handleAddToBag}
                className="flex-1 h-[52px] bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.4]" /> Add to Bag
              </button>
              <button
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(product.id)}
                className={`w-[52px] h-[52px] border border-[#E8E2D8] bg-[#FFFFFF] flex items-center justify-center transition-colors ${
                  wished ? "text-[#B99A62] border-[#B99A62]" : "hover:border-[#222222]"
                }`}
              >
                <Heart className={`w-4 h-4 ${wished ? "fill-[#B99A62]" : ""}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full mt-3 py-3.5 border border-[#222222] text-[#222222] text-[11px] uppercase tracking-[0.22em] hover:bg-[#222222] hover:text-[#FAF8F3] transition-colors"
            >
              Buy Now
            </button>

            {/* PIN code delivery checker */}
            <form onSubmit={handlePinCheck} className="mt-7 p-4 bg-[#F1EADF] border border-[#E8E2D8]">
              <label className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] block mb-2">
                Check Insured Delivery Estimate
              </label>
              <div className="flex gap-2">
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="Enter 6-digit PIN code"
                  className="flex-1 bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2 text-[13px] outline-none focus:border-[#B99A62]"
                />
                <button
                  type="submit"
                  className="px-4 bg-[#222222] text-[#FAF8F3] text-[10px] uppercase tracking-[0.18em] hover:bg-[#B99A62] transition-colors"
                >
                  Check
                </button>
              </div>
              {pinResult && (
                <p
                  className={`text-[12px] mt-2 ${
                    pinResult.valid ? "text-[#222222]" : "text-red-700"
                  }`}
                >
                  {pinResult.message}
                </p>
              )}
            </form>

            {/* Assurance mini row */}
            <div className="grid grid-cols-3 gap-2 mt-6 text-[11px] text-[#77736D]">
              <div className="flex flex-col items-center text-center gap-1.5 py-3 border border-[#E8E2D8]">
                <Truck className="w-4 h-4 text-[#B99A62]" />
                <span>Insured Transit</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 py-3 border border-[#E8E2D8]">
                <ShieldCheck className="w-4 h-4 text-[#B99A62]" />
                <span>Transparent Specs</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 py-3 border border-[#E8E2D8]">
                <Sparkles className="w-4 h-4 text-[#B99A62]" />
                <span>Gift Box Included</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-8 border-t border-[#E8E2D8]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="border-b border-[#E8E2D8]">
                    <button
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-left text-[12px] uppercase tracking-[0.18em] text-[#222222] hover:text-[#B99A62] transition-colors"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 border-t border-[#E8E2D8]">
        <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#222222] mb-10">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 md:px-10 pb-20 border-t border-[#E8E2D8] pt-16">
          <h2 className="font-editorial text-3xl md:text-4xl font-light text-[#222222] mb-10">
            Recently Viewed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.map((p) => (
              p ? <ProductCard key={p.id} product={p} /> : null
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-[#222222]/90 flex items-center justify-center p-6"
          >
            <button
              aria-label="Close viewer"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-[#FAF8F3] hover:text-[#B99A62]"
            >
              <X className="w-7 h-7" />
            </button>
            <img
              src={product.images[activeImg] ?? product.images[0]}
              alt={product.name}
              className="max-h-[88vh] max-w-[90vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
