import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Engagement Rings" };
export default function EngagementRingsPage() {
  return <CatalogueView title="Engagement Rings" eyebrow="Eternal Love" description="Architectural solitaire and cathedral settings crafted to honour a lifetime promise." presetFilter="engagement" bannerImage="/images/rings.jpg" />;
}
