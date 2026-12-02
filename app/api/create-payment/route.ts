import { NextRequest, NextResponse } from "next/server";
import { calculateTotals, getTier } from "@/lib/event";

interface CartLine {
  tierId: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Payment provider is not configured. Set PAYSTACK_SECRET_KEY." },
      { status: 500 },
    );
  }

  let body: {
    email?: string;
    fullName?: string;
    phone?: string;
    items?: CartLine[];
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const email = (body.email || "").trim();
  const fullName = (body.fullName || "").trim();
  const phone = (body.phone || "").trim();
  const items = Array.isArray(body.items) ? body.items : [];

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }
  if (!fullName) {
    return NextResponse.json({ error: "Full name is required" }, { status: 400 });
  }
  if (items.length === 0 || items.some((i) => !(i.quantity > 0))) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // Server-side pricing: never trust client amounts.
  const lines = items.map((i) => ({
    tierId: getTier(i.tierId).id,
    name: getTier(i.tierId).name,
    unitPrice: getTier(i.tierId).price,
    quantity: i.quantity,
  }));
  const { subtotal, serviceFee, total } = calculateTotals(
    lines.map((l) => ({ tierId: l.tierId, quantity: l.quantity })),
  );

  const reference = `WKND26-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;

  const origin = req.nextUrl.origin;

  const payload = {
    email,
    amount: total * 100, // Paystack expects kobo
    reference,
    currency: "NGN",
    callback_url: `${origin}/payment/success?reference=${reference}`,
    metadata: {
      fullName,
      phone,
      eventId: "wknd-dec26",
      items: lines,
      subtotal,
      serviceFee,
      total,
    },
  };

  try {
    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok || !data.status) {
      console.error("Paystack initialize error:", data);
      return NextResponse.json(
        { error: data.message || "Failed to initialize payment" },
        { status: 502 },
      );
    }

    return NextResponse.json({
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
      total,
    });
  } catch (err) {
    console.error("Paystack request failed:", err);
    return NextResponse.json(
      { error: "Could not reach payment provider" },
      { status: 502 },
    );
  }
}
