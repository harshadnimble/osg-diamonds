"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DIAMOND_SHAPES } from "@/data/catalog";

const FOUR_CS = [
  {
    id: "cut",
    title: "Cut",
    subtitle: "The Architecture of Light",
    summary:
      "Cut determines how harmoniously a diamond reflects light back to the eye. Even a flawless stone appears muted if proportioned poorly.",
    grades: [
      { label: "Ideal", note: "Maximum brilliance, fire & scintillation. Precision angles and polish." },
      { label: "Excellent", note: "Exceptional light return with balanced symmetry and crisp facets." },
      { label: "Very Good", note: "Luminous sparkle offering remarkable beauty and collector value." },
    ],
  },
  {
    id: "colour",
    title: "Colour",
    subtitle: "Pure Near-Colourless Radiance",
    summary:
      "Graded from D (completely colourless) to Z. At Maison Elara, our curation focuses on D through H tones for cool, crisp radiance in every metal setting.",
    grades: [
      { label: "D – F", note: "Colourless — icy pure whiteness, ideal for platinum and white gold." },
      { label: "G – H", note: "Near-colourless — virtually white to the naked eye, warm poise in 18K gold." },
    ],
  },
  {
    id: "clarity",
    title: "Clarity",
    subtitle: "Natural Purity Under Magnification",
    summary:
      "Measures microscopic internal inclusions or surface blemishes visible under 10× magnification.",
    grades: [
      { label: "IF", note: "Internally Flawless — exceptionally rare with no internal inclusions." },
      { label: "VVS1 – VVS2", note: "Very, Very Slightly Included — minute inclusions invisible without expert loupe." },
      { label: "VS1 – VS2", note: "Very Slightly Included — eye-clean brilliance with balanced value." },
    ],
  },
  {
    id: "carat",
    title: "Carat",
    subtitle: "Measured Weight & Presence",
    summary:
      "Carat measures weight (1 carat = 0.2 grams). Elongated shapes such as Oval, Emerald, and Pear often create greater visual presence per carat.",
    grades: [
      { label: "0.50 ct", note: "Delicate signature solitaire for effortless everyday elegance." },
      { label: "1.00 ct", note: "Classic balanced proportion for engagement solitaires." },
      { label: "1.50 – 2.00 ct+", note: "Commanding heirloom presence crafted for milestone moments." },
    ],
  },
];

function ShapeGlyph({ shape }: { shape: string }) {
  const stroke = "#B99A62";
  switch (shape) {
    case "Emerald":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <polygon points="20,10 44,10 52,18 52,46 44,54 20,54 12,46 12,18" />
          <polygon points="24,18 40,18 44,22 44,42 40,46 24,46 20,42 20,22" />
          <line x1="20" y1="10" x2="24" y2="18" />
          <line x1="44" y1="10" x2="40" y2="18" />
          <line x1="20" y1="54" x2="24" y2="46" />
          <line x1="44" y1="54" x2="40" y2="46" />
        </svg>
      );
    case "Oval":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <ellipse cx="32" cy="32" rx="18" ry="24" />
          <ellipse cx="32" cy="32" rx="10" ry="15" />
          <line x1="32" y1="8" x2="32" y2="17" />
          <line x1="32" y1="47" x2="32" y2="56" />
          <line x1="14" y1="32" x2="22" y2="32" />
          <line x1="42" y1="32" x2="50" y2="32" />
        </svg>
      );
    case "Pear":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <path d="M32 8 C46 26, 50 36, 50 42 A18 18 0 0 1 14 42 C14 36, 18 26, 32 8 Z" />
          <path d="M32 18 C40 30, 42 36, 42 41 A10 10 0 0 1 22 41 C22 36, 24 30, 32 18 Z" />
        </svg>
      );
    case "Radiant":
    case "Princess":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <rect x="14" y="14" width="36" height="36" rx={shape === "Radiant" ? 5 : 0} />
          <rect x="23" y="23" width="18" height="18" />
          <line x1="14" y1="14" x2="23" y2="23" />
          <line x1="50" y1="14" x2="41" y2="23" />
          <line x1="14" y1="50" x2="23" y2="41" />
          <line x1="50" y1="50" x2="41" y2="41" />
        </svg>
      );
    case "Marquise":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <path d="M32 6 Q52 32 32 58 Q12 32 32 6 Z" />
          <path d="M32 16 Q42 32 32 48 Q22 32 32 16 Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke={stroke} strokeWidth="1.2">
          <circle cx="32" cy="32" r="22" />
          <polygon points="32,16 44,24 44,40 32,48 20,40 20,24" />
          <line x1="32" y1="10" x2="32" y2="16" />
          <line x1="32" y1="48" x2="32" y2="54" />
          <line x1="10" y1="32" x2="20" y2="32" />
          <line x1="44" y1="32" x2="54" y2="32" />
        </svg>
      );
  }
}

export default function DiamondEducationPage() {
  const [activeC, setActiveC] = useState("cut");
  const [caratSim, setCaratSim] = useState(1.25);

  const currentC = FOUR_CS.find((c) => c.id === activeC) ?? FOUR_CS[0];

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Hero */}
      <section className="bg-[#222222] text-[#FAF8F3] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#B99A62]">
              The Diamond Guide
            </p>
            <h1 className="font-editorial text-5xl md:text-6xl font-light leading-[1.06]">
              Understanding Brilliance & The 4Cs
            </h1>
            <p className="text-[15px] text-[#FAF8F3]/75 leading-relaxed max-w-xl">
              An educated collector chooses with quiet confidence. Explore how cut, colour,
              clarity, carat, and diamond origin shape the beauty and permanence of every stone.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                href="/shop?diamondType=Natural"
                className="px-7 py-3.5 bg-[#B99A62] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#FAF8F3] hover:text-[#222222] transition-colors"
              >
                Natural Diamonds
              </Link>
              <Link
                href="/shop?diamondType=Lab-Grown"
                className="px-7 py-3.5 border border-[#FAF8F3]/35 text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:border-[#B99A62] transition-colors"
              >
                Lab-Grown Diamonds
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-square overflow-hidden border border-[#FAF8F3]/15">
              <img
                src="/images/rings.jpg"
                alt="Emerald-cut diamond solitaire study"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4Cs */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
            Interactive Education
          </p>
          <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
            Explore the 4Cs
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FOUR_CS.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveC(c.id)}
              className={`px-7 py-3 text-[11px] uppercase tracking-[0.22em] border transition-colors ${
                activeC === c.id
                  ? "bg-[#222222] text-[#FAF8F3] border-[#222222]"
                  : "border-[#E8E2D8] bg-[#FFFFFF] text-[#222222] hover:border-[#B99A62]"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="bg-[#F1EADF] border border-[#E8E2D8] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">
              {currentC.subtitle}
            </p>
            <h3 className="font-editorial text-4xl text-[#222222]">{currentC.title}</h3>
            <p className="text-[14px] text-[#77736D] leading-relaxed">{currentC.summary}</p>
            <div className="space-y-3 pt-4">
              {currentC.grades.map((g) => (
                <div key={g.label} className="bg-[#FAF8F3] border border-[#E8E2D8] p-4 flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B99A62] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.16em] font-medium text-[#222222]">
                      {g.label}
                    </p>
                    <p className="text-[13px] text-[#77736D] mt-0.5">{g.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FAF8F3] border border-[#E8E2D8] p-8 text-center">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#77736D] mb-4">
              Interactive Visual Scale · Carat Weight
            </p>
            <div className="h-[180px] flex items-center justify-center">
              <div
                style={{
                  width: `${Math.round(46 + caratSim * 38)}px`,
                  height: `${Math.round(46 + caratSim * 38)}px`,
                }}
                className="rounded-full border border-[#B99A62] bg-gradient-to-br from-[#FFFFFF] via-[#F1EADF] to-[#E8E2D8] flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <span className="font-editorial text-lg text-[#222222]">
                  {caratSim.toFixed(2)} ct
                </span>
              </div>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.25"
              value={caratSim}
              onChange={(e) => setCaratSim(Number(e.target.value))}
              aria-label="Simulate diamond carat weight"
              className="w-full max-w-xs accent-[#B99A62] mt-4"
            />
            <p className="text-[12px] text-[#77736D] mt-2">
              Approx. visual diameter for a round brilliant diamond (illustrative scale).
            </p>
          </div>
        </div>
      </section>

      {/* Shapes */}
      <section className="bg-[#F1EADF] border-y border-[#E8E2D8] py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">
                Silhouettes
              </p>
              <h2 className="font-editorial text-4xl md:text-5xl font-light text-[#222222]">
                Explore Diamond Shapes
              </h2>
            </div>
            <Link
              href="/diamond-jewellery"
              className="text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] inline-flex items-center gap-1.5"
            >
              Shop Diamonds <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIAMOND_SHAPES.map((s) => (
              <Link
                key={s.name}
                href="/diamond-jewellery"
                className="bg-[#FAF8F3] border border-[#E8E2D8] p-7 hover:border-[#B99A62] transition-colors group"
              >
                <ShapeGlyph shape={s.name} />
                <h3 className="font-editorial text-2xl text-[#222222] mt-4 group-hover:text-[#B99A62] transition-colors">
                  {s.name}
                </h3>
                <p className="text-[13px] text-[#77736D] mt-2 leading-relaxed">{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Natural vs Lab-Grown */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#E8E2D8] bg-[#FFFFFF] p-9 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">Origin 01</p>
            <h3 className="font-editorial text-3xl text-[#222222]">Natural Diamonds</h3>
            <p className="text-[14px] text-[#77736D] leading-relaxed">
              Formed deep within the earth over billions of years, natural diamonds carry timeless
              geological rarity and enduring heirloom sentiment.
            </p>
            <Link
              href="/shop?diamondType=Natural"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] pt-2"
            >
              Browse Natural Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="border border-[#E8E2D8] bg-[#FFFFFF] p-9 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B99A62]">Origin 02</p>
            <h3 className="font-editorial text-3xl text-[#222222]">Lab-Grown Diamonds</h3>
            <p className="text-[14px] text-[#77736D] leading-relaxed">
              Chemically, physically, and optically identical to mined diamonds, created in modern
              controlled environments for exceptional size and contemporary transparency.
            </p>
            <Link
              href="/shop?diamondType=Lab-Grown"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#222222] hover:text-[#B99A62] pt-2"
            >
              Browse Lab-Grown Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
        <p className="text-[11px] text-[#77736D] mt-6 text-center">
          Note: Individual grading certificates (such as GIA/IGI or BIS Hallmark) are only claimed
          where backed by verified merchant documentation on live inventory.
        </p>
      </section>
    </div>
  );
}
