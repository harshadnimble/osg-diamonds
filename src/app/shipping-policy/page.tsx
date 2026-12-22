export const metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen py-16 md:py-24 px-6">
      <article className="max-w-[820px] mx-auto space-y-6 text-[#77736D] text-[14px] leading-relaxed">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">Concierge Policy</p>
        <h1 className="font-editorial text-4xl md:text-5xl text-[#222222]">Shipping Policy</h1>
        <p>Complimentary insured delivery is provided on orders above ₹25,000 across serviceable PIN codes in India. Orders below ₹25,000 incur a flat ₹750 insured courier charge.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">Transit Times</h2>
        <p>Ready-to-ship pieces typically arrive in 3–5 business days for metro cities and 5–8 business days for other regions. Custom-sized or made-to-order pieces require additional crafting time.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">Tamper-Evident Packaging</h2>
        <p>Every shipment travels in discreet, tamper-evident presentation packaging requiring signature verification upon delivery.</p>
      </article>
    </div>
  );
}
