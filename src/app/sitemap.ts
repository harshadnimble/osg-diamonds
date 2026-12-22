import type { MetadataRoute } from "next";
import { INITIAL_PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://maisonelara.in";
  const staticRoutes = [
    "",
    "/shop",
    "/new-arrivals",
    "/bestsellers",
    "/gold-jewellery",
    "/diamond-jewellery",
    "/engagement-rings",
    "/wedding-collection",
    "/rings",
    "/earrings",
    "/necklaces",
    "/bracelets",
    "/pendants",
    "/mens-jewellery",
    "/collections",
    "/diamonds",
    "/about",
    "/craftsmanship",
    "/contact",
    "/wishlist",
    "/cart",
    "/track-order",
    "/privacy-policy",
    "/terms",
    "/shipping-policy",
    "/returns-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })),
    ...INITIAL_PRODUCTS.map((p) => ({
      url: `${base}/products/${p.slug}`,
      lastModified: new Date(p.createdAt),
    })),
  ];
}
