"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Package,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Users,
  MessageSquare,
  Mail,
  ShieldAlert,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, slugify } from "@/lib/format";
import type { Order, Product } from "@/types";

type AdminTab = "overview" | "products" | "orders" | "coupons" | "reviews" | "subscribers";

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    coupons,
    reviews,
    subscribers,
    addProduct,
    deleteProduct,
    updateOrderStatus,
    addCoupon,
    toggleCoupon,
    toggleReviewApproval,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [newName, setNewName] = useState("");
  const [newSku, setNewSku] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Rings");
  const [newImage, setNewImage] = useState("/images/rings.jpg");

  const [couponCode, setCouponCode] = useState("");
  const [couponVal, setCouponVal] = useState("10");

  const totalRevenue = orders.reduce((s, o) => s + o.totalInr, 0);
  const pendingOrders = orders.filter((o) => o.status === "Pending" || o.status === "Crafting").length;
  const lowStock = products.filter((p) => p.stockQty <= 4).length;

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(newPrice);
    if (!newName.trim() || !Number.isFinite(price) || price <= 0) return;
    const slug = slugify(newName);
    const created: Product = {
      id: `prod-${Date.now()}`,
      sku: newSku.trim() || `ELR-${Math.floor(100 + Math.random() * 899)}`,
      slug,
      name: newName.trim(),
      subtitle: `18K Yellow Gold · ${newCategory}`,
      description: "New creation added via the Maison Elara Admin Atelier portal.",
      category: newCategory,
      categorySlug: slugify(newCategory),
      collection: "Modern Classics",
      collectionSlug: "modern-classics",
      priceInr: price,
      images: [newImage],
      isNew: true,
      inStock: true,
      stockQty: 5,
      rating: 5.0,
      reviewCount: 0,
      occasions: ["Gifting", "Daily Wear"],
      metal: {
        metalType: "Gold",
        purity: "18K",
        color: "Yellow Gold",
        weightGrams: 4.0,
        availableColors: ["Yellow Gold", "Rose Gold", "White Gold"],
        availablePurities: ["18K"],
        makingChargesInr: Math.round(price * 0.08),
        taxRatePercent: 3,
      },
      isDemo: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addProduct(created);
    setNewName("");
    setNewSku("");
    setNewPrice("");
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    addCoupon({
      code,
      discountType: "percent",
      value: Number(couponVal) || 10,
      minOrderInr: 25000,
      description: `${couponVal}% privilege on orders above ₹25,000`,
      isActive: true,
    });
    setCouponCode("");
  };

  const TABS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "coupons", label: "Coupons", icon: Tag },
    { id: "reviews", label: "Reviews", icon: MessageSquare },
    { id: "subscribers", label: "Subscribers", icon: Mail },
  ];

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Admin Header */}
      <div className="bg-[#222222] text-[#FAF8F3] border-b border-[#FAF8F3]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#B99A62]">
              Maison Elara Back-Office
            </p>
            <h1 className="font-editorial text-4xl font-light mt-1">Admin Atelier Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[11px] bg-[#FAF8F3]/10 px-3 py-1.5 text-[#E8D5B0]">
              <ShieldAlert className="w-3.5 h-3.5" /> Protect with Supabase RBAC in production
            </span>
            <Link
              href="/"
              className="px-4 py-2 border border-[#FAF8F3]/30 text-[10px] uppercase tracking-[0.18em] hover:border-[#B99A62]"
            >
              View Storefront
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-2 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-[12px] uppercase tracking-[0.14em] transition-colors text-left ${
                tab === id
                  ? "bg-[#222222] text-[#FAF8F3]"
                  : "text-[#77736D] hover:bg-[#F1EADF] hover:text-[#222222]"
              }`}
            >
              <Icon className="w-4 h-4 stroke-[1.4]" />
              {label}
            </button>
          ))}
        </aside>

        {/* Main Workspace */}
        <div className="lg:col-span-10">
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: "Total Order Value (Draft)", val: formatINR(totalRevenue), icon: BarChart3 },
                  { label: "Total Orders", val: String(orders.length), icon: ShoppingBag },
                  { label: "Catalogue Pieces", val: String(products.length), icon: Package },
                  { label: "Low Stock (≤4)", val: String(lowStock), icon: Users },
                ].map(({ label, val, icon: Icon }) => (
                  <div key={label} className="bg-[#FFFFFF] border border-[#E8E2D8] p-6">
                    <Icon className="w-4 h-4 text-[#B99A62] mb-3" />
                    <p className="font-editorial text-3xl text-[#222222]">{val}</p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#77736D] mt-1">{label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-6">
                  <h2 className="font-editorial text-2xl text-[#222222] mb-4">Pending & Crafting</h2>
                  <p className="text-[13px] text-[#77736D]">
                    {pendingOrders} order(s) currently awaiting fulfilment or crafting completion.
                  </p>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-6">
                  <h2 className="font-editorial text-2xl text-[#222222] mb-4">Newsletter Reach</h2>
                  <p className="text-[13px] text-[#77736D]">
                    {subscribers.length} private list subscriber(s) recorded locally.
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === "products" && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddProduct}
                className="bg-[#F1EADF] border border-[#E8E2D8] p-6 space-y-4"
              >
                <h2 className="font-editorial text-2xl text-[#222222] flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#B99A62]" /> Add New Piece
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Product Name" className="md:col-span-2 bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px]" />
                  <input value={newSku} onChange={(e) => setNewSku(e.target.value)} placeholder="SKU (auto)" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px]" />
                  <input required type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Price (INR)" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px]" />
                  <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px]">
                    <option>Rings</option>
                    <option>Earrings</option>
                    <option>Necklaces</option>
                    <option>Bracelets</option>
                    <option>Pendants</option>
                    <option>Engagement Rings</option>
                  </select>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <select value={newImage} onChange={(e) => setNewImage(e.target.value)} className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2 text-[12px]">
                    <option value="/images/rings.jpg">Studio Ring Image</option>
                    <option value="/images/earrings.jpg">Studio Earrings Image</option>
                    <option value="/images/necklaces.jpg">Studio Necklace Image</option>
                    <option value="/images/bracelets.jpg">Studio Bracelet Image</option>
                    <option value="/images/pendants.jpg">Studio Pendant Image</option>
                  </select>
                  <button type="submit" className="px-6 py-2.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em] hover:bg-[#B99A62] transition-colors">
                    Add to Catalogue
                  </button>
                </div>
              </form>

              <div className="bg-[#FFFFFF] border border-[#E8E2D8] overflow-x-auto">
                <table className="w-full text-[13px] text-left">
                  <thead className="bg-[#F1EADF] text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
                    <tr>
                      <th className="p-4">Piece</th>
                      <th className="p-4">SKU</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E2D8]">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="p-4 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover bg-[#F1EADF]" />
                          <span className="font-medium text-[#222222]">{p.name}</span>
                        </td>
                        <td className="p-4 text-[#77736D]">{p.sku}</td>
                        <td className="p-4 text-[#77736D]">{p.category}</td>
                        <td className="p-4 font-medium">{formatINR(p.priceInr)}</td>
                        <td className="p-4">{p.stockQty}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => deleteProduct(p.id)}
                            aria-label={`Delete ${p.name}`}
                            className="text-[#77736D] hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="bg-[#FFFFFF] border border-[#E8E2D8] overflow-x-auto">
              <table className="w-full text-[13px] text-left">
                <thead className="bg-[#F1EADF] text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
                  <tr>
                    <th className="p-4">Order Ref</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2D8]">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="p-4 font-medium">{o.orderNumber}</td>
                      <td className="p-4 text-[#77736D]">{o.customerName}</td>
                      <td className="p-4 font-medium">{formatINR(o.totalInr)}</td>
                      <td className="p-4 text-[12px] text-[#77736D]">{o.paymentStatus}</td>
                      <td className="p-4">
                        <select
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as Order["status"])}
                          className="border border-[#E8E2D8] bg-[#FAF8F3] px-2.5 py-1.5 text-[12px]"
                        >
                          {["Pending", "Confirmed", "Crafting", "Shipped", "Delivered", "Cancelled"].map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "coupons" && (
            <div className="space-y-6">
              <form onSubmit={handleAddCoupon} className="bg-[#F1EADF] border border-[#E8E2D8] p-6 flex flex-wrap gap-3">
                <input required value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Code (e.g. FESTIVE15)" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px] flex-1" />
                <input type="number" value={couponVal} onChange={(e) => setCouponVal(e.target.value)} placeholder="% off" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3 py-2.5 text-[13px] w-28" />
                <button type="submit" className="px-6 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]">
                  Create Code
                </button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coupons.map((c) => (
                  <div key={c.code} className="bg-[#FFFFFF] border border-[#E8E2D8] p-5 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#222222] tracking-[0.12em]">{c.code}</p>
                      <p className="text-[12px] text-[#77736D] mt-0.5">{c.description}</p>
                    </div>
                    <button
                      onClick={() => toggleCoupon(c.code)}
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.16em] border ${
                        c.isActive ? "border-[#B99A62] text-[#9B7E49]" : "border-[#E8E2D8] text-[#77736D]"
                      }`}
                    >
                      {c.isActive ? "Active" : "Paused"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "reviews" && (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className="bg-[#FFFFFF] border border-[#E8E2D8] p-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-[#222222]">
                      {r.author} · <span className="text-[#77736D] font-normal">{r.productName}</span>
                    </p>
                    <p className="text-[13px] text-[#77736D] mt-1">{r.comment}</p>
                  </div>
                  <button
                    onClick={() => toggleReviewApproval(r.id)}
                    className={`px-3 py-1 text-[10px] uppercase tracking-[0.16em] border shrink-0 ${
                      r.approved ? "border-[#B99A62] text-[#9B7E49]" : "border-[#E8E2D8] text-[#77736D]"
                    }`}
                  >
                    {r.approved ? "Approved" : "Hidden"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "subscribers" && (
            <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-6">
              <h2 className="font-editorial text-2xl text-[#222222] mb-4">
                Newsletter Subscribers ({subscribers.length})
              </h2>
              <ul className="divide-y divide-[#E8E2D8] text-[13px]">
                {subscribers.map((email) => (
                  <li key={email} className="py-3 text-[#222222]">{email}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
