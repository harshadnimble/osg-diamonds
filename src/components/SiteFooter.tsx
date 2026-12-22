"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function SiteFooter() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setMsg({ text: res.message, ok: res.success });
    if (res.success) setEmail("");
  };

  return (
    <footer className="bg-[#222222] text-[#FAF8F3] border-t border-[#E8E2D8]/15">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF8F3]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-editorial text-[30px] tracking-[0.24em] text-[#FAF8F3] leading-none">
                ELARA
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B99A62] mt-2">
                Fine Jewellery & Diamonds
              </p>
            </div>
            <p className="text-[13px] leading-relaxed text-[#FAF8F3]/70 max-w-sm">
              Timeless fine jewellery crafted with precision, restraint, and enduring respect for
              precious materials. Designed for collectors who value quiet permanence.
            </p>
            <div className="space-y-2 pt-2 text-[12px] text-[#FAF8F3]/70">
              <p className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#B99A62]" />
                Kala Ghoda, Mumbai · Jaipur Atelier (Demo)
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#B99A62]" />
                +91 22 4000 1890 (Concierge Placeholder)
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#B99A62]" />
                concierge@maisonelara.in
              </p>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">Shop</h3>
            <ul className="space-y-2.5 text-[13px] text-[#FAF8F3]/75">
              {[
                { label: "Shop All", href: "/shop" },
                { label: "New Arrivals", href: "/new-arrivals" },
                { label: "Bestsellers", href: "/bestsellers" },
                { label: "Rings", href: "/rings" },
                { label: "Earrings", href: "/earrings" },
                { label: "Necklaces", href: "/necklaces" },
                { label: "Bracelets", href: "/bracelets" },
                { label: "Pendants", href: "/pendants" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#B99A62] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">The Maison</h3>
            <ul className="space-y-2.5 text-[13px] text-[#FAF8F3]/75">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Craftsmanship", href: "/craftsmanship" },
                { label: "Collections", href: "/collections" },
                { label: "Diamond Education", href: "/diamonds" },
                { label: "Order Tracking", href: "/track-order" },
                { label: "Contact Us", href: "/contact" },
                { label: "Admin Portal", href: "/admin" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#B99A62] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">
              The Private List
            </h3>
            <p className="text-[13px] text-[#FAF8F3]/70 leading-relaxed">
              Receive quiet invitations to private previews, seasonal collections, and stories from
              our atelier.
            </p>
            <form onSubmit={handleSubmit} className="pt-1">
              <div className="flex border-b border-[#FAF8F3]/35 focus-within:border-[#B99A62] transition-colors pb-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="bg-transparent text-[13px] text-[#FAF8F3] placeholder:text-[#FAF8F3]/40 flex-1 outline-none"
                  required
                />
                <button
                  type="submit"
                  className="text-[11px] uppercase tracking-[0.2em] text-[#B99A62] hover:text-[#FAF8F3] flex items-center gap-1.5 transition-colors"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {msg && (
                <p
                  className={`text-[12px] mt-2 ${
                    msg.ok ? "text-[#B99A62]" : "text-red-300"
                  }`}
                >
                  {msg.text}
                </p>
              )}
            </form>

            <div className="pt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF8F3]/45 mb-2">
                Accepted Payment Methods (Via Live Gateway)
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] tracking-[0.14em] uppercase text-[#FAF8F3]/65">
                {["Razorpay", "UPI", "Visa", "Mastercard", "RuPay", "Net Banking"].map((m) => (
                  <span
                    key={m}
                    className="border border-[#FAF8F3]/15 px-2.5 py-1"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#FAF8F3]/55 tracking-[0.06em]">
          <p>© {new Date().getFullYear()} Maison Elara. Demonstration platform for preview purposes.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#FAF8F3] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FAF8F3] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/shipping-policy" className="hover:text-[#FAF8F3] transition-colors">
              Shipping Policy
            </Link>
            <Link href="/returns-policy" className="hover:text-[#FAF8F3] transition-colors">
              Returns & Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
