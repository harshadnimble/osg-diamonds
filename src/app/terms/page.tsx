export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen py-16 md:py-24 px-6">
      <article className="max-w-[820px] mx-auto space-y-6 text-[#77736D] text-[14px] leading-relaxed">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">Legal</p>
        <h1 className="font-editorial text-4xl md:text-5xl text-[#222222]">Terms & Conditions</h1>
        <p>Last updated: December 2026 (Template placeholder for merchant legal review).</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">1. Product Specifications & Pricing</h2>
        <p>Prices are displayed in Indian Rupees (INR). Applicable GST (3% for fine jewellery) and shipping charges are calculated transparently at checkout. Demonstration listings in preview mode are clearly labelled.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">2. Orders & Acceptance</h2>
        <p>Draft orders placed prior to payment gateway configuration do not constitute a binding sale until verified payment capture and merchant confirmation.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">3. Documentation</h2>
        <p>Hallmarking or diamond grading certificates are issued only with verified live merchant inventory.</p>
      </article>
    </div>
  );
}
