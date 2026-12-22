import { NextResponse } from "next/server";

/**
 * Server-side Razorpay Order Creation Scaffold.
 * Never simulates fake payment success. Requires live RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const amountInr = Number(body?.amountInr ?? 0);
    if (!Number.isFinite(amountInr) || amountInr <= 0) {
      return NextResponse.json({ error: "Invalid order amount." }, { status: 400 });
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret || keyId.includes("xxxxxxxx")) {
      return NextResponse.json(
        {
          configured: false,
          message:
            "Razorpay live credentials are not configured in environment variables. Order saved as a draft awaiting gateway integration.",
        },
        { status: 503 }
      );
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: Math.round(amountInr * 100), // paise
        currency: "INR",
        receipt: `elara_${Date.now()}`,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: "Razorpay order creation failed", details: errText },
        { status: 502 }
      );
    }

    const order = await response.json();
    return NextResponse.json({ configured: true, order, keyId });
  } catch (err) {
    return NextResponse.json(
      { error: "Unexpected checkout error", details: String(err) },
      { status: 500 }
    );
  }
}
