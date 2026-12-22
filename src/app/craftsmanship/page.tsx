import Link from "next/link";

export const metadata = { title: "Our Craftsmanship" };

const PILLARS = [
  {
    num: "01",
    title: "Design & Proportion",
    desc: "Every silhouette begins as a hand-drawn study focused on balance, drape, and how light interacts with skin.",
  },
  {
    num: "02",
    title: "Precious Alloys",
    desc: "We work in solid 18K and 22K gold alongside pure 950 platinum, finished for lasting sheen and comfortable heirloom weight.",
  },
  {
    num: "03",
    title: "Hand Stone-Setting",
    desc: "Master setters calibrate each claw, bezel, and pavé seat under magnification to hold every stone securely while maximising light entry.",
  },
  {
    num: "04",
    title: "Final Inspection",
    desc: "Each finished piece undergoes polish review, clasp tension testing, and specification verification prior to presentation.",
  },
];

export default function CraftsmanshipPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">The Atelier</p>
            <h1 className="font-editorial text-5xl md:text-6xl font-light text-[#222222]">
              Our Craftsmanship
            </h1>
            <p className="text-[15px] text-[#77736D] leading-relaxed">
              Where discipline meets warmth. Explore the quiet stages that transform raw precious
              metal and loose diamonds into enduring heirlooms.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img src="/images/earrings.jpg" alt="Fine craftsmanship detail" className="w-full aspect-[16/10] object-cover border border-[#E8E2D8]" />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PILLARS.map((p) => (
          <div key={p.num} className="bg-[#FFFFFF] border border-[#E8E2D8] p-8 space-y-4">
            <p className="font-editorial text-3xl text-[#B99A62]">{p.num}</p>
            <h2 className="font-editorial text-2xl text-[#222222]">{p.title}</h2>
            <p className="text-[13px] text-[#77736D] leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-[900px] mx-auto px-6 pb-20 text-center">
        <Link
          href="/shop"
          className="inline-block px-9 py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
        >
          Discover Finished Creations
        </Link>
      </section>
    </div>
  );
}
