export const metadata = { title: "Return & Refund Policy" };

export default function ReturnsPolicyPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen py-16 md:py-24 px-6">
      <article className="max-w-[820px] mx-auto space-y-6 text-[#77736D] text-[14px] leading-relaxed">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">Concierge Policy</p>
        <h1 className="font-editorial text-4xl md:text-5xl text-[#222222]">Return & Refund Policy</h1>
        <p>Unworn creations in original sealed condition accompanied by original packaging, tags, and merchant documentation may be eligible for return or exchange within 14 days of receipt, subject to quality inspection.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">Exclusions</h2>
        <p>Bespoke engraved items, custom-sized rings, and damaged or altered pieces may not be eligible for standard return.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">Refund Processing</h2>
        <p>Approved refunds are returned to the original payment method within 7–10 business days after inspection completion.</p>
      </article>
    </div>
  );
}
