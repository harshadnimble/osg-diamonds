# Maison Elara — Luxury Jewellery & Diamond E-Commerce Platform

A complete, responsive fine jewellery & diamond e-commerce platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, **Supabase (PostgreSQL + Auth)**, and **Razorpay** server-side integration scaffolding.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Environment Setup (Live Production)

Copy `.env.example` to `.env.local` and supply your credentials:

- **Supabase**: Run `supabase/schema.sql` in your Supabase SQL Editor to create all 19 normalized tables, indexes, foreign keys, and Row Level Security policies.
- **Razorpay**: Add `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to activate live INR payment order creation via `/api/checkout/razorpay`.
- **Admin RBAC**: Assign `role = 'admin'` in `public.users` to protect `/admin` routes in production.

Without live API keys, the platform runs seamlessly in clearly labelled **Demo Mode** with local persistence (`localStorage`) so every flow—catalogue filtering, search, wishlist, cart, coupons, checkout draft orders, order tracking, customer accounts, and admin CRUD—works out of the box. Never claim live payment capture or fabricated certifications without verified merchant records.
