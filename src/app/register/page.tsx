"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";

export default function RegisterPage() {
  const router = useRouter();
  const { registerDemo } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerDemo(name, email, phone);
    router.push("/account");
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[82vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-[460px] w-full bg-[#FFFFFF] border border-[#E8E2D8] p-9 md:p-11">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] text-center mb-2">
          Join the Maison
        </p>
        <h1 className="font-editorial text-4xl text-center text-[#222222]">Create Account</h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Full Name
            </label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Email Address
            </label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Mobile Number
            </label>
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Password
            </label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]" />
          </div>
          <button
            type="submit"
            className="w-full mt-2 py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
          >
            Create Account
          </button>
        </form>

        <div className="mt-7 pt-6 border-t border-[#E8E2D8] text-center text-[13px] text-[#77736D]">
          Already registered?{" "}
          <Link href="/login" className="text-[#222222] underline underline-offset-4 hover:text-[#B99A62]">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
