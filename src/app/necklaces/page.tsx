import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Necklaces" };
export default function NecklacesPage() {
  return <CatalogueView title="Necklaces" eyebrow="Fine Jewellery" description="Graduated tennis necklaces and sculptural 22K gold collars." presetCategory="necklaces" bannerImage="/images/necklaces.jpg" />;
}
