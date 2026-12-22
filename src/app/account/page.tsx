"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, MapPin, Package, Heart, User, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function AccountPage() {
  const { user, orders, wishlist, logout, addAddress, removeAddress } = useStore();
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  if (!user) {
    return (
      <div className="max-w-[700px] mx-auto px-6 py-28 text-center">
        <User className="w-10 h-10 text-[#B99A62] mx-auto mb-4 stroke-[1.2]" />
        <h1 className="font-editorial text-4xl text-[#222222]">Customer Account</h1>
        <p className="text-[14px] text-[#77736D] mt-2">
          Please sign in to access your orders, wishlist, and saved addresses.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/login" className="px-8 py-3.5 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]">
            Sign In
          </Link>
          <Link href="/register" className="px-8 py-3.5 border border-[#222222]/30 text-[#222222] text-[11px] uppercase tracking-[0.2em]">
            Register
          </Link>
        </div>
      </div>
    );
  }

  const handleAddAddr = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      label: "Saved Address",
      fullName: user.name,
      phone: user.phone,
      line1,
      city,
      state,
      pincode,
      country: "India",
    });
    setLine1("");
    setCity("");
    setState("");
    setPincode("");
  };

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-14">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-1">
              Collector Dashboard
            </p>
            <h1 className="font-editorial text-4xl text-[#222222]">Welcome, {user.name}</h1>
            <p className="text-[13px] text-[#77736D] mt-1">{user.email}</p>
          </div>
          <button
            onClick={logout}
            className="px-5 py-2.5 border border-[#222222]/30 text-[11px] uppercase tracking-[0.18em] inline-flex items-center gap-2 hover:bg-[#222222] hover:text-[#FAF8F3] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 space-y-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/orders" className="bg-[#FFFFFF] border border-[#E8E2D8] p-7 hover:border-[#B99A62] transition-colors">
            <Package className="w-5 h-5 text-[#B99A62] mb-3 stroke-[1.4]" />
            <p className="font-editorial text-3xl text-[#222222]">{orders.length}</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#77736D] mt-1">My Orders</p>
          </Link>
          <Link href="/wishlist" className="bg-[#FFFFFF] border border-[#E8E2D8] p-7 hover:border-[#B99A62] transition-colors">
            <Heart className="w-5 h-5 text-[#B99A62] mb-3 stroke-[1.4]" />
            <p className="font-editorial text-3xl text-[#222222]">{wishlist.length}</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#77736D] mt-1">Saved Pieces</p>
          </Link>
          <div className="bg-[#FFFFFF] border border-[#E8E2D8] p-7">
            <MapPin className="w-5 h-5 text-[#B99A62] mb-3 stroke-[1.4]" />
            <p className="font-editorial text-3xl text-[#222222]">{user.addresses.length}</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#77736D] mt-1">Addresses</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-editorial text-3xl text-[#222222]">Recent Orders</h2>
            <Link href="/orders" className="text-[11px] uppercase tracking-[0.18em] text-[#B99A62]">
              View All
            </Link>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E8E2D8] divide-y divide-[#E8E2D8]">
            {orders.slice(0, 4).map((o) => (
              <div key={o.id} className="p-5 flex flex-wrap items-center justify-between gap-4 text-[13px]">
                <div>
                  <p className="font-medium text-[#222222]">{o.orderNumber}</p>
                  <p className="text-[12px] text-[#77736D]">{o.createdAt} · {o.items.length} item(s)</p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#B99A62]">{o.status}</span>
                <p className="font-medium text-[#222222]">{formatINR(o.totalInr)}</p>
                <Link href={`/track-order?order=${o.orderNumber}`} className="text-[11px] uppercase tracking-[0.16em] underline underline-offset-4">
                  Track
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Address Book */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-editorial text-3xl text-[#222222] mb-5">Saved Addresses</h2>
            <div className="space-y-4">
              {user.addresses.length === 0 ? (
                <p className="text-[13px] text-[#77736D]">No addresses saved yet.</p>
              ) : (
                user.addresses.map((addr) => (
                  <div key={addr.id} className="bg-[#FFFFFF] border border-[#E8E2D8] p-5 flex justify-between gap-4">
                    <div className="text-[13px] text-[#77736D]">
                      <p className="text-[#222222] font-medium">{addr.label} · {addr.fullName}</p>
                      <p className="mt-1">{addr.line1}, {addr.city}, {addr.state} - {addr.pincode}</p>
                    </div>
                    <button onClick={() => removeAddress(addr.id)} className="text-[#77736D] hover:text-[#222222]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <form onSubmit={handleAddAddr} className="bg-[#F1EADF] border border-[#E8E2D8] p-7 space-y-4">
            <h3 className="font-editorial text-2xl text-[#222222]">Add New Address</h3>
            <input required value={line1} onChange={(e) => setLine1(e.target.value)} placeholder="Street Address" className="w-full bg-[#FFFFFF] border border-[#E8E2D8] px-3.5 py-2.5 text-[13px]" />
            <div className="grid grid-cols-3 gap-3">
              <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3.5 py-2.5 text-[13px]" />
              <input required value={state} onChange={(e) => setState(e.target.value)} placeholder="State" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3.5 py-2.5 text-[13px]" />
              <input required value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="PIN" className="bg-[#FFFFFF] border border-[#E8E2D8] px-3.5 py-2.5 text-[13px]" />
            </div>
            <button type="submit" className="px-7 py-3 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.2em]">
              Save Address
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
