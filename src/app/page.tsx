"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Truck, RefreshCw, Star } from "lucide-react";
import { CATEGORIES, COLLECTIONS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

const FADE_UP = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export default function HomePage() {
  const { products, reviews, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 8);
  const diamondHighlights = products.filter((p) => p.diamond).slice(0, 4);
  const approvedReviews = reviews.filter((r) => r.approved);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setNewsletterMsg(res.message);
    if (res.success) setEmail("");
  };

  return (
    <div className="bg-[#FAF8F3] text-[#222222]">
      {/* C. HERO SECTION */}
      <section className="relative w-full h-[86vh] min-h-[600px] max-h-[900px] overflow-hidden bg-[#222222]">
        <motion.img
          src="/images/hero-campaign.jpg"
          alt="Maison Elara fine gold and diamond rivière campaign"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222]/65 via-[#222222]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/50 via-transparent to-transparent" />

        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 md:px-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-[#FAF8F3]"
          >
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#E8D5B0] mb-5">
              High Jewellery · Atelier 2026
            </p>
            <h1 className="font-editorial text-[46px] sm:text-[62px] lg:text-[74px] font-light leading-[1.03] tracking-[0.02em]">
              THE ART OF
              <br />
              TIMELESS BEAUTY
            </h1>
            <p className="text-[15px] md:text-[16px] font-light text-[#FAF8F3]/85 leading-relaxed mt-6 max-w-md">
              Discover exquisite jewellery, thoughtfully crafted to celebrate every extraordinary
              moment.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-10">
              <Link
                href="/shop"
                className="px-8 py-4 bg-[#FAF8F3] text-[#222222] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] hover:text-[#FAF8F3] transition-colors inline-flex items-center gap-2.5"
              >
                Shop Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/diamonds"
                className="px-8 py-4 border border-[#FAF8F3]/70 text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#FAF8F3]/12 transition-colors"
              >
                Discover More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subtle Trust Strip */}
      <section className="border-b border-[#E8E2D8] bg-[#FAF8F3]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-[12px]">
          {[
            { icon: Truck, title: "Insured Delivery", desc: "Complimentary above ₹25,000" },
            { icon: ShieldCheck, title: "Transparent Origin", desc: "Documented product specs" },
            { icon: RefreshCw, title: "14-Day Returns", desc: "Subject to policy terms" },
            { icon: Sparkles, title: "Atelier Care", desc: "Lifetime cleaning guidance" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3.5">
              <Icon className="w-4 h-4 text-[#B99A62] stroke-[1.4] shrink-0" />
              <div>
                <p className="uppercase tracking-[0.14em] text-[10px] text-[#222222] font-medium">
                  {title}
                </p>
                <p className="text-[#77736D] text-[12px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* D. SHOP BY CATEGORY */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <motion.div {...FADE_UP} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
              The House Archive
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] luxury-underline self-start md:self-auto"
          >
            View All Creations
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
            >
              <Link href={`/${cat.slug}`} className="group block">
                <div className="aspect-[4/5] bg-[#F1EADF] overflow-hidden relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover luxury-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F3]">
                    <h3 className="font-editorial text-2xl md:text-3xl font-light leading-none">
                      {cat.name}
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.2em] mt-2 inline-flex items-center gap-1.5 text-[#FAF8F3]/90">
                      Explore <ArrowRight className="w-3 h-3" />
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* E. FEATURED COLLECTIONS */}
      <section className="bg-[#F1EADF] py-20 md:py-28 border-y border-[#E8E2D8]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <motion.div {...FADE_UP} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
              Signature Stories
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
              Featured Collections
            </h2>
            <p className="text-[14px] text-[#77736D] mt-4 leading-relaxed">
              Five distinctive chapters uniting sculptural goldsmithing with the luminous poise of
              precision-cut diamonds.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {COLLECTIONS.map((col, idx) => (
              <motion.div
                key={col.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
              >
                <Link href={`/shop?collection=${col.slug}`} className="group block">
                  <div className="aspect-[3/4] bg-[#FAF8F3] overflow-hidden border border-[#E8E2D8]">
                    <img
                      src={col.image}
                      alt={col.name}
                      className="w-full h-full object-cover luxury-zoom"
                    />
                  </div>
                  <h3 className="font-editorial text-[22px] mt-4 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-[12px] text-[#77736D] mt-1 leading-relaxed">
                    {col.tagline}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* F. BESTSELLING PRODUCTS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <motion.div {...FADE_UP} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
              Collector Favourites
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
              Bestselling Creations
            </h2>
          </div>
          <Link
            href="/bestsellers"
            className="text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] luxury-underline self-start md:self-auto"
          >
            Shop All Bestsellers
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {bestsellers.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* G. DEDICATED DIAMOND COLLECTION */}
      <section className="bg-[#222222] text-[#FAF8F3] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <motion.div {...FADE_UP} className="lg:col-span-6 space-y-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#B99A62]">
                The Diamond Maison
              </p>
              <h2 className="font-editorial text-4xl md:text-6xl font-light leading-[1.06]">
                Precision Cut.
                <br />
                Luminous Calm.
              </h2>
              <p className="text-[14px] text-[#FAF8F3]/75 leading-relaxed max-w-lg">
                Explore natural and lab-grown diamond solitaires, rivière necklaces, and articulated
                drops. Learn how cut, colour, clarity, and carat shape brilliance inside our
                interactive diamond guide.
              </p>
              <div className="flex flex-wrap gap-4 pt-3">
                <Link
                  href="/diamond-jewellery"
                  className="px-7 py-3.5 bg-[#B99A62] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#FAF8F3] hover:text-[#222222] transition-colors"
                >
                  Shop Diamonds
                </Link>
                <Link
                  href="/diamonds"
                  className="px-7 py-3.5 border border-[#FAF8F3]/35 text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:border-[#B99A62] transition-colors"
                >
                  Explore the 4Cs
                </Link>
              </div>
            </motion.div>
            <motion.div {...FADE_UP} className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden border border-[#FAF8F3]/12">
                <img
                  src="/images/necklaces.jpg"
                  alt="Graduated Diamond Tennis Necklace"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {diamondHighlights.map((item) => (
              <Link key={item.id} href={`/products/${item.slug}`} className="group block">
                <div className="aspect-square overflow-hidden bg-[#2C2C2A]">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 luxury-zoom"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B99A62] mt-3">
                  {item.diamond?.diamondType} · {item.diamond?.totalCarat} ct
                </p>
                <p className="font-editorial text-xl text-[#FAF8F3] mt-0.5 group-hover:text-[#B99A62] transition-colors">
                  {item.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H. BRAND STORY */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div {...FADE_UP} className="lg:col-span-6">
            <div className="aspect-[4/5] bg-[#F1EADF] overflow-hidden">
              <img
                src="/images/pendants.jpg"
                alt="Maison Elara craftsmanship and oval diamond pendant"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div {...FADE_UP} className="lg:col-span-6 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">
              Our Philosophy
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light leading-[1.1] text-[#222222]">
              Crafted for quiet permanence, never fleeting trends.
            </h2>
            <p className="text-[15px] text-[#77736D] leading-relaxed">
              Maison Elara unites generations of Indian goldsmithing intuition with the restraint of
              modern editorial design. Every prong, bevel, and articulated link is calibrated so the
              piece feels weightless on the skin while honouring the natural fire of each stone.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E8E2D8]">
              <div>
                <p className="font-editorial text-3xl text-[#222222]">18K & 22K</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D] mt-1">
                  Precious Gold & 950 Platinum
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#222222]">4Cs First</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D] mt-1">
                  Natural & Lab-Grown Transparency
                </p>
              </div>
            </div>
            <div className="pt-3 flex gap-6">
              <Link
                href="/about"
                className="text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] luxury-underline"
              >
                Read Our Story
              </Link>
              <Link
                href="/craftsmanship"
                className="text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] luxury-underline"
              >
                Explore Craftsmanship
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* I. EDITORIAL CAMPAIGN BANNER */}
      <section className="relative h-[520px] md:h-[620px] overflow-hidden bg-[#222222]">
        <img
          src="/images/bracelets.jpg"
          alt="Golden Heritage Editorial Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#222222]/45" />
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col items-center justify-center text-center text-[#FAF8F3]">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#E8D5B0] mb-4">
            Seasonal Campaign
          </p>
          <h2 className="font-editorial text-4xl md:text-6xl font-light max-w-2xl leading-tight">
            Sculptural Gold. Effortless Everyday Luxury.
          </h2>
          <Link
            href="/gold-jewellery"
            className="mt-8 px-9 py-4 bg-[#FAF8F3] text-[#222222] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] hover:text-[#FAF8F3] transition-colors"
          >
            Explore Golden Heritage
          </Link>
        </div>
      </section>

      {/* J. TESTIMONIALS (Clearly labelled demo content) */}
      <section className="bg-[#F1EADF] border-y border-[#E8E2D8] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
              Reflections · Demo Content
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
              From Our Collectors
            </h2>
            <p className="text-[12px] text-[#77736D] mt-3">
              Illustrative demo testimonials displayed until verified merchant reviews are published.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {approvedReviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#FAF8F3] border border-[#E8E2D8] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B99A62] mb-5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B99A62]" />
                    ))}
                  </div>
                  <p className="font-editorial text-[22px] leading-snug text-[#222222]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-[#E8E2D8]">
                  <p className="text-[13px] font-medium text-[#222222]">
                    {review.author} · <span className="font-normal text-[#77736D]">{review.city}</span>
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#77736D] mt-1">
                    {review.productName} · Demo Review
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. NEWSLETTER */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-3">
            The Maison Journal
          </p>
          <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            Join the Private List
          </h2>
          <p className="text-[14px] text-[#77736D] mt-4 leading-relaxed">
            Be the first to discover limited-edition solitaire releases, atelier stories, and
            private viewing invitations.
          </p>
          <form onSubmit={handleSubscribe} className="mt-9 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              required
              className="flex-1 bg-[#FFFFFF] border border-[#E8E2D8] px-5 py-4 text-[13px] text-[#222222] outline-none focus:border-[#B99A62] transition-colors"
            />
            <button
              type="submit"
              className="px-9 py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
            >
              Subscribe
            </button>
          </form>
          {newsletterMsg && (
            <p className="text-[12px] text-[#9B7E49] mt-3">{newsletterMsg}</p>
          )}
        </div>
      </section>
    </div>
  );
}
