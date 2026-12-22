import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Wedding Collection" };
export default function WeddingCollectionPage() {
  return <CatalogueView title="Wedding Collection" eyebrow="The Bridal Suite" description="22K heirloom collars, eternity bands, and luminous bridal pairings crafted for celebration." presetFilter="wedding" bannerImage="/images/hero-campaign.jpg" />;
}
