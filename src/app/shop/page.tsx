import React, { Suspense } from "react";
import CatalogueView from "@/components/CatalogueView";
import ShopClientWrapper from "@/app/shop/ShopClientWrapper";

export const metadata = {
  title: "Shop All Fine Jewellery",
  description: "Explore Maison Elara's complete collection of gold and diamond jewellery.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <CatalogueView
          title="Shop All Creations"
          eyebrow="Maison Elara Archive"
          description="Timeless gold and diamond pieces crafted with quiet architectural restraint."
        />
      }
    >
      <ShopClientWrapper />
    </Suspense>
  );
}
