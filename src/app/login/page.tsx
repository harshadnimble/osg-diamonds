"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo(email);
    router.push("/account");
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[82vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-[460px] w-full bg-[#FFFFFF] border border-[#E8E2D8] p-9 md:p-11">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] text-center mb-2">
          Private Access
        </p>
        <h1 className="font-editorial text-4xl text-center text-[#222222]">Sign In</h1>
        <p className="text-[12px] text-[#77736D] text-center mt-2">
          {isSupabaseConfigured
            ? "Supabase Auth connected."
            : "Demo session mode active — live auth connects via Supabase env vars."}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] block mb-1.5">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-7 pt-6 border-t border-[#E8E2D8] text-center text-[13px] text-[#77736D]">
          New to Maison Elara?{" "}
          <Link href="/register" className="text-[#222222] underline underline-offset-4 hover:text-[#B99A62]">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}
