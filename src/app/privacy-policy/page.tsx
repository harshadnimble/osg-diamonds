export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-screen py-16 md:py-24 px-6">
      <article className="max-w-[820px] mx-auto space-y-6 text-[#77736D] text-[14px] leading-relaxed">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62]">Legal</p>
        <h1 className="font-editorial text-4xl md:text-5xl text-[#222222]">Privacy Policy</h1>
        <p>Last updated: December 2026 (Template placeholder for merchant legal review).</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">1. Information We Collect</h2>
        <p>When live, Maison Elara collects only the contact, shipping, and account information required to process fine jewellery orders, deliver concierge support, and fulfil legal obligations.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">2. Payment Security</h2>
        <p>Payment credentials are processed exclusively through verified payment gateways (such as Razorpay) and are never stored directly on Maison Elara servers.</p>
        <h2 className="font-editorial text-2xl text-[#222222] pt-4">3. Your Rights</h2>
        <p>Customers may request access to, correction of, or deletion of their personal data by contacting our concierge desk at concierge@maisonelara.in.</p>
      </article>
    </div>
  );
}
