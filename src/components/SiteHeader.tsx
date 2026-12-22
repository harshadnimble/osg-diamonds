"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ChevronRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COLLECTIONS } from "@/data/catalog";

const ANNOUNCEMENTS = [
  "Complimentary insured delivery across India on orders above ₹25,000",
  "Private Atelier Consultations · Book a bespoke diamond viewing",
  "Demo Storefront · Clearly labelled demonstration catalogue & flows",
];

const NAV_ITEMS = [
  { label: "Shop", href: "/shop", mega: "shop" },
  { label: "Collections", href: "/collections", mega: "collections" },
  { label: "Diamonds", href: "/diamonds", mega: "diamonds" },
  { label: "Gold Jewellery", href: "/gold-jewellery" },
  { label: "Engagement", href: "/engagement-rings" },
  { label: "Our Story", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { wishlist, getCartTotals, setCartDrawerOpen, setSearchOpen, user } = useStore();
  const { itemCount } = getCartTotals();

  const [showBar, setShowBar] = useState(true);
  const [announceIdx, setAnnounceIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!showBar) return;
    const id = setInterval(() => {
      setAnnounceIdx((i) => (i + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [showBar]);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <div
      className="sticky top-0 z-50 w-full"
      onMouseLeave={() => setActiveMega(null)}
    >
      {/* Announcement Bar */}
      <AnimatePresence initial={false}>
        {showBar && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 34, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#222222] text-[#FAF8F3] overflow-hidden relative flex items-center justify-center px-10"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={announceIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="text-[11px] tracking-[0.16em] uppercase text-center truncate"
              >
                {ANNOUNCEMENTS[announceIdx]}
              </motion.p>
            </AnimatePresence>
            <button
              aria-label="Dismiss announcement"
              onClick={() => setShowBar(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF8F3]/70 hover:text-[#FAF8F3] transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header */}
      <header
        className={`w-full border-b transition-all duration-300 ${
          scrolled || !isHome || activeMega
            ? "bg-[#FAF8F3]/95 backdrop-blur-md border-[#E8E2D8]"
            : "bg-[#FAF8F3]/90 backdrop-blur-sm border-[#E8E2D8]/60"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 -ml-1.5 text-[#222222] hover:text-[#B99A62] transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            <Link
              href="/"
              className="flex flex-col items-start group"
              aria-label="Maison Elara Home"
            >
              <span className="font-editorial text-[24px] md:text-[26px] tracking-[0.22em] font-medium text-[#222222] leading-none">
                ELARA
              </span>
              <span className="text-[9px] tracking-[0.28em] uppercase text-[#77736D] mt-1 group-hover:text-[#B99A62] transition-colors">
                Fine Jewellery
              </span>
            </Link>
          </div>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <div
                  key={item.label}
                  onMouseEnter={() => setActiveMega(item.mega ?? null)}
                  className="h-[72px] flex items-center"
                >
                  <Link
                    href={item.href}
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors luxury-underline ${
                      active || activeMega === item.mega
                        ? "text-[#B99A62]"
                        : "text-[#222222] hover:text-[#B99A62]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            <button
              aria-label="Search catalogue"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-[#222222] hover:text-[#B99A62] transition-colors"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.4]" />
            </button>

            <Link
              href={user ? "/account" : "/login"}
              aria-label="Account"
              className="hidden sm:flex p-1.5 text-[#222222] hover:text-[#B99A62] transition-colors relative"
            >
              <User className="w-[18px] h-[18px] stroke-[1.4]" />
              {user && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#B99A62]" />
              )}
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-1.5 text-[#222222] hover:text-[#B99A62] transition-colors relative"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.4]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[16px] h-[16px] rounded-full bg-[#B99A62] text-[#FFFFFF] text-[9px] font-medium flex items-center justify-center px-1">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              aria-label="Open shopping bag"
              onClick={() => setCartDrawerOpen(true)}
              className="p-1.5 text-[#222222] hover:text-[#B99A62] transition-colors relative"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.4]" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[16px] h-[16px] rounded-full bg-[#222222] text-[#FAF8F3] text-[9px] font-medium flex items-center justify-center px-1">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Panel */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF8F3] border-b border-[#E8E2D8] shadow-[0_24px_48px_-24px_rgba(34,34,34,0.12)]"
            >
              <div className="max-w-[1440px] mx-auto px-10 py-10">
                {activeMega === "shop" && (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-3 space-y-3">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#77736D] mb-4">
                        By Category
                      </p>
                      {[
                        { label: "Shop All Creations", href: "/shop" },
                        { label: "Rings", href: "/rings" },
                        { label: "Earrings", href: "/earrings" },
                        { label: "Necklaces", href: "/necklaces" },
                        { label: "Bracelets", href: "/bracelets" },
                        { label: "Pendants", href: "/pendants" },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block text-[14px] text-[#222222] hover:text-[#B99A62] transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="col-span-3 space-y-3">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#77736D] mb-4">
                        Curated Edits
                      </p>
                      {[
                        { label: "New Arrivals", href: "/new-arrivals" },
                        { label: "Bestsellers", href: "/bestsellers" },
                        { label: "Gold Jewellery", href: "/gold-jewellery" },
                        { label: "Diamond Jewellery", href: "/diamond-jewellery" },
                        { label: "Wedding Collection", href: "/wedding-collection" },
                        { label: "Men's Jewellery", href: "/mens-jewellery" },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block text-[14px] text-[#222222] hover:text-[#B99A62] transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="col-span-6 grid grid-cols-2 gap-6">
                      <Link href="/engagement-rings" className="group block overflow-hidden">
                        <div className="aspect-[16/10] bg-[#F1EADF] overflow-hidden">
                          <img
                            src="/images/rings.jpg"
                            alt="Engagement Rings"
                            className="w-full h-full object-cover luxury-zoom"
                          />
                        </div>
                        <p className="font-editorial text-lg mt-3 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                          The Bridal Edit
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                          Explore Engagement Rings
                        </p>
                      </Link>
                      <Link href="/diamond-jewellery" className="group block overflow-hidden">
                        <div className="aspect-[16/10] bg-[#F1EADF] overflow-hidden">
                          <img
                            src="/images/necklaces.jpg"
                            alt="The Diamond Edit"
                            className="w-full h-full object-cover luxury-zoom"
                          />
                        </div>
                        <p className="font-editorial text-lg mt-3 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                          The Diamond Edit
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                          Shop Rivière & Solitaires
                        </p>
                      </Link>
                    </div>
                  </div>
                )}

                {activeMega === "collections" && (
                  <div className="grid grid-cols-5 gap-6">
                    {COLLECTIONS.map((col) => (
                      <Link key={col.slug} href={`/shop?collection=${col.slug}`} className="group block">
                        <div className="aspect-[4/5] bg-[#F1EADF] overflow-hidden">
                          <img
                            src={col.image}
                            alt={col.name}
                            className="w-full h-full object-cover luxury-zoom"
                          />
                        </div>
                        <p className="font-editorial text-[19px] mt-3 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                          {col.name}
                        </p>
                        <p className="text-[12px] text-[#77736D] mt-0.5 line-clamp-1">
                          {col.tagline}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}

                {activeMega === "diamonds" && (
                  <div className="grid grid-cols-12 gap-10">
                    <div className="col-span-4 space-y-3">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#77736D] mb-4">
                        Diamond Collections
                      </p>
                      {[
                        { label: "All Diamond Jewellery", href: "/diamond-jewellery" },
                        { label: "Natural Diamonds", href: "/shop?diamondType=Natural" },
                        { label: "Lab-Grown Diamonds", href: "/shop?diamondType=Lab-Grown" },
                        { label: "Solitaire Engagement Rings", href: "/engagement-rings" },
                        { label: "Diamond Education · The 4Cs", href: "/diamonds" },
                      ].map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="block text-[14px] text-[#222222] hover:text-[#B99A62] transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="col-span-8 grid grid-cols-2 gap-6">
                      <Link href="/diamonds" className="group block">
                        <div className="aspect-[16/9] bg-[#F1EADF] overflow-hidden">
                          <img
                            src="/images/pendants.jpg"
                            alt="Understanding the 4Cs"
                            className="w-full h-full object-cover luxury-zoom"
                          />
                        </div>
                        <p className="font-editorial text-xl mt-3 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                          Guide to the 4Cs
                        </p>
                        <p className="text-[12px] text-[#77736D]">
                          Cut, Colour, Clarity & Carat explained interactively
                        </p>
                      </Link>
                      <Link href="/craftsmanship" className="group block">
                        <div className="aspect-[16/9] bg-[#F1EADF] overflow-hidden">
                          <img
                            src="/images/hero-campaign.jpg"
                            alt="Our Craftsmanship"
                            className="w-full h-full object-cover object-top luxury-zoom"
                          />
                        </div>
                        <p className="font-editorial text-xl mt-3 text-[#222222] group-hover:text-[#B99A62] transition-colors">
                          The Atelier
                        </p>
                        <p className="text-[12px] text-[#77736D]">
                          Hand-setting, proportion & finishing discipline
                        </p>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Slide-Over Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#222222]/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 bottom-0 w-[86%] max-w-[360px] bg-[#FAF8F3] flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="h-[72px] px-6 border-b border-[#E8E2D8] flex items-center justify-between">
                  <span className="font-editorial text-[22px] tracking-[0.22em]">ELARA</span>
                  <button
                    aria-label="Close menu"
                    onClick={() => setMobileOpen(false)}
                    className="p-1 text-[#222222]"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>

                <div className="px-6 py-6 space-y-1">
                  {[
                    { label: "Shop All", href: "/shop" },
                    { label: "New Arrivals", href: "/new-arrivals" },
                    { label: "Bestsellers", href: "/bestsellers" },
                    { label: "Gold Jewellery", href: "/gold-jewellery" },
                    { label: "Diamond Jewellery", href: "/diamond-jewellery" },
                    { label: "Engagement Rings", href: "/engagement-rings" },
                    { label: "Wedding Collection", href: "/wedding-collection" },
                    { label: "Collections", href: "/collections" },
                    { label: "Diamond Education", href: "/diamonds" },
                    { label: "Our Craftsmanship", href: "/craftsmanship" },
                    { label: "About Us", href: "/about" },
                    { label: "Contact Us", href: "/contact" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between py-3 border-b border-[#E8E2D8]/70 text-[13px] tracking-[0.12em] uppercase text-[#222222]"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#77736D] stroke-[1.25]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-[#F1EADF] space-y-3">
                <Link
                  href={user ? "/account" : "/login"}
                  className="block w-full text-center py-3 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]"
                >
                  {user ? "My Account" : "Sign In / Register"}
                </Link>
                <Link
                  href="/admin"
                  className="block w-full text-center py-2.5 border border-[#222222]/25 text-[#222222] text-[10px] uppercase tracking-[0.2em]"
                >
                  Admin Atelier Portal
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
