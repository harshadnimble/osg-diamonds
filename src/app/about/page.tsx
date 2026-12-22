import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-20 md:py-28">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#B99A62] mb-3">The Maison</p>
          <h1 className="font-editorial text-5xl md:text-6xl font-light text-[#222222]">
            Quiet Luxury, Enduring Form
          </h1>
          <p className="text-[15px] text-[#77736D] mt-5 max-w-2xl mx-auto leading-relaxed">
            Maison Elara was conceived as a modern fine jewellery house uniting warm Indian
            goldsmithing heritage with crisp, timeless architectural restraint.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="aspect-[4/5] bg-[#F1EADF] overflow-hidden">
          <img src="/images/hero-campaign.jpg" alt="Maison Elara Brand Story" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-6">
          <h2 className="font-editorial text-4xl font-light text-[#222222]">
            Designed to be worn closely and passed forward.
          </h2>
          <p className="text-[14px] text-[#77736D] leading-relaxed">
            We believe true luxury never shouts. It rests in the weight of a balanced 18K gold
            hinge, the precision of four tapered prongs holding an emerald-cut stone, and the calm
            confidence of transparent provenance.
          </p>
          <p className="text-[14px] text-[#77736D] leading-relaxed">
            Every creation in this showcase highlights our design system and digital flagship
            vision — crafted for clarity, warmth, and an effortless collector experience across
            desktop and mobile.
          </p>
          <div className="pt-4">
            <Link
              href="/craftsmanship"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
            >
              Explore Craftsmanship <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
