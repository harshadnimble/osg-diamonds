import CatalogueView from "@/components/CatalogueView";
export const metadata = { title: "Bracelets" };
export default function BraceletsPage() {
  return <CatalogueView title="Bracelets" eyebrow="Fine Jewellery" description="Minimalist hinged gold bangles and supple diamond tennis bracelets." presetCategory="bracelets" bannerImage="/images/bracelets.jpg" />;
}
