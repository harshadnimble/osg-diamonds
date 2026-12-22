import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartDrawer from "@/components/CartDrawer";
import SearchOverlay from "@/components/SearchOverlay";
import ToastStack from "@/components/ToastStack";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maison Elara | Fine Jewellery & Diamonds",
    template: "%s | Maison Elara",
  },
  description:
    "Discover exquisite fine jewellery and precision-cut diamonds crafted in 18K & 22K gold and 950 platinum. Timeless silhouettes thoughtfully designed to celebrate extraordinary moments.",
  keywords: [
    "luxury jewellery",
    "diamond engagement rings",
    "18k gold jewellery",
    "solitaire diamonds",
    "fine jewellery India",
    "Maison Elara",
  ],
  openGraph: {
    title: "Maison Elara | Fine Jewellery & Diamonds",
    description:
      "The Art of Timeless Beauty. Explore fine gold and diamond jewellery handcrafted with enduring elegance.",
    type: "website",
    locale: "en_IN",
    siteName: "Maison Elara",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-[#FAF8F3] text-[#222222] font-sans antialiased selection:bg-[#B99A62]/20 selection:text-[#222222]">
        <StoreProvider>
          <div className="min-h-screen flex flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CartDrawer />
          <SearchOverlay />
          <ToastStack />
        </StoreProvider>
      </body>
    </html>
  );
}
