import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "New Arrivals" };
export default function NewArrivalsPage() {
  return <CatalogueView title="New Arrivals" eyebrow="Latest Releases" description="Fresh silhouettes recently unveiled from the Maison Elara atelier." presetFilter="new" bannerImage="/images/hero-campaign.jpg" />;
}
