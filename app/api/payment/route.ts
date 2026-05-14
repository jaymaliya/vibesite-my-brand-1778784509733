import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = "INR" } = body;

    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "";

    if (!keySecret) {
      // Return a mock order if no secret configured
      return NextResponse.json({
        id: "order_mock_" + Date.now(),
        amount: amount * 100,
        currency,
      });
    }

    const Razorpay = (await import("razorpay")).default;
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency,
      receipt: "receipt_" + Date.now(),
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("Payment route error:", error);
    return NextResponse.json(
      { id: "order_fallback_" + Date.now(), amount: 0, currency: "INR" },
      { status: 200 }
    );
  }
}