import { prisma } from "@/app/lib/prisma";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("reference");

  if (!reference) {
    return Response.json({ error: "No reference provided" }, { status: 400 });
  }

  // Verify with Paystack
  const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
    },
  });

  const data = await res.json();

  if (!data.status || data.data.status !== "success") {
    return Response.json({ error: "Payment not verified", details: data.data?.gateway_response }, { status: 400 });
  }

  // Update order to PAID
  const order = await prisma.order.findFirst({
    where: { OR: [{ id: reference }, { paymentId: reference }] },
  });

  if (!order) {
    return Response.json({ error: "Order not found" }, { status: 404 });
  }

  if (order.status !== "PAID" && order.status !== "FULFILLED") {
    await prisma.order.update({
      where: { id: order.id },
      data: { status: "PAID", paymentId: data.data.reference },
    });

    // Clear user's cart
    await prisma.cartItem.deleteMany({ where: { userId: order.userId } });
  }

  return Response.json({ success: true, order_id: order.id });
}
