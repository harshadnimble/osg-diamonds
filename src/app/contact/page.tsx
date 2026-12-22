"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, MessageCircle, Check } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Private Consultation");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      <section className="bg-[#F1EADF] border-b border-[#E8E2D8] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#B99A62] mb-2">Concierge</p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light text-[#222222]">
            Contact Maison Elara
          </h1>
          <p className="text-[14px] text-[#77736D] mt-3 max-w-xl">
            Speak with our specialists for bespoke solitaire guidance, sizing inquiries, or private
            atelier appointments. (Placeholder concierge details for demo.)
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-6">
          {[
            { icon: MapPin, label: "Flagship Salon (Demo)", value: "18, Kala Ghoda Heritage Precinct, Mumbai 400001" },
            { icon: Phone, label: "Concierge Desk", value: "+91 22 4000 1890 (Mon–Sat, 11 AM – 7 PM IST)" },
            { icon: Mail, label: "Email", value: "concierge@maisonelara.in" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-[#FFFFFF] border border-[#E8E2D8] p-6 flex gap-4">
              <Icon className="w-5 h-5 text-[#B99A62] shrink-0 mt-0.5 stroke-[1.4]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">{label}</p>
                <p className="text-[14px] text-[#222222] mt-1">{value}</p>
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/919820000000?text=Hello%20Maison%20Elara%2C%20I%20would%20like%20assistance%20with%20a%20jewellery%20inquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 border border-[#222222] text-[#222222] text-[11px] uppercase tracking-[0.2em] hover:bg-[#222222] hover:text-[#FAF8F3] transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> Connect via WhatsApp
          </a>
        </div>

        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8E2D8] p-8 md:p-10">
          {sent ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F1EADF] text-[#B99A62] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-editorial text-3xl text-[#222222]">Message Received (Demo)</h2>
              <p className="text-[13px] text-[#77736D] max-w-md mx-auto">
                Thank you for writing to Maison Elara. In production, this inquiry routes to your
                concierge CRM or email handler.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 text-[11px] uppercase tracking-[0.18em] text-[#B99A62] underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-editorial text-3xl text-[#222222] mb-2">Write to Us</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] block mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] block mb-1.5">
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
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] block mb-1.5">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
                >
                  <option>Private Consultation</option>
                  <option>Engagement Ring Inquiry</option>
                  <option>Order & Delivery Assistance</option>
                  <option>Sizing & Care</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#77736D] block mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#E8E2D8] bg-[#FAF8F3] px-4 py-3 text-[13px] outline-none focus:border-[#B99A62]"
                />
              </div>
              <button
                type="submit"
                className="px-9 py-4 bg-[#222222] text-[#FAF8F3] text-[11px] uppercase tracking-[0.22em] hover:bg-[#B99A62] transition-colors"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
