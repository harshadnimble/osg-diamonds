import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Diamond Jewellery" };
export default function DiamondJewelleryPage() {
  return <CatalogueView title="Diamond Jewellery" eyebrow="Natural & Lab-Grown" description="Solitaires, tennis necklaces, and articulated drops selected for luminous fire and calm symmetry." presetFilter="diamond" bannerImage="/images/necklaces.jpg" />;
}
