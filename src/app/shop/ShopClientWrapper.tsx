"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import CatalogueView from "@/components/CatalogueView";

export default function ShopClientWrapper() {
  const params = useSearchParams();
  const collection = params.get("collection") ?? undefined;
  const diamondType = params.get("diamondType") ?? "";
  const search = params.get("search") ?? "";

  return (
    <CatalogueView
      title="Shop All Creations"
      eyebrow="Maison Elara Archive"
      description="Explore our complete demonstration catalogue of 18K & 22K gold silhouettes, 950 platinum settings, and precision-cut natural and lab-grown diamonds."
      presetCollection={collection}
      initialDiamondType={diamondType}
      initialSearch={search}
    />
  );
}
