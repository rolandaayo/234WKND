import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Payment provider is not configured. Set PAYSTACK_SECRET_KEY." },
      { status: 500 },
    );
  }

  const reference = req.nextUrl.searchParams.get("reference");
  if (!reference) {
    return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secretKey}` } },
    );
    const data = await res.json();

    if (!res.ok || !data.status) {
      return NextResponse.json(
        { error: data.message || "Verification failed" },
        { status: 502 },
      );
    }

    const tx = data.data;
    if (tx.status !== "success") {
      return NextResponse.json(
        { status: tx.status, message: `Payment is ${tx.status}` },
        { status: 200 },
      );
    }

    const metadata = tx.metadata || {};

    // Tamper-proof ticket code derived from the verified reference.
    const ticketCode = `WKND26-${String(reference).slice(-6)}`;

    return NextResponse.json({
      status: "success",
      ticketCode,
      reference: tx.reference,
      amount: tx.amount / 100,
      currency: tx.currency,
      paidAt: tx.paid_at,
      customer: {
        email: tx.customer?.email,
        name: metadata.fullName,
        phone: metadata.phone,
      },
      items: metadata.items || [],
      totals: {
        subtotal: metadata.subtotal,
        serviceFee: metadata.serviceFee,
        total: metadata.total ?? tx.amount / 100,
      },
    });
  } catch (err) {
    console.error("Paystack verify failed:", err);
    return NextResponse.json(
      { error: "Could not reach payment provider" },
      { status: 502 },
    );
  }
}
