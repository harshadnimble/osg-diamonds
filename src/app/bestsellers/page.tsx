import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Bestsellers" };
export default function BestsellersPage() {
  return <CatalogueView title="Bestsellers" eyebrow="Collector Favourites" description="The most sought-after silhouettes in 18K gold and precision-cut diamonds." presetFilter="bestseller" bannerImage="/images/necklaces.jpg" />;
}
