import { prisma } from "@/app/lib/prisma";
import { getSession } from "@/app/lib/auth";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Please log in" }, { status: 401 });
  }

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    return Response.json({ error: "Cart is empty" }, { status: 400 });
  }

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.salePrice) * item.quantity,
    0
  );

  // Create pending order first
  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      subtotal: total,
      total,
      status: "PENDING",
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.product.salePrice,
        })),
      },
    },
  });

  // Initialize Paystack transaction
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: session.user.email,
      amount: Math.round(total * 100), // Paystack uses pesewas (GHS) or kobo (NGN)
      currency: process.env.PAYSTACK_CURRENCY || "GHS",
      reference: order.id,
      callback_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://newkeyai.moondoog.com"}/checkout/verify?reference=${order.id}`,
      metadata: {
        order_id: order.id,
        user_id: session.user.id,
        items: cartItems.map((i) => ({ title: i.product.title, qty: i.quantity })),
      },
    }),
  });

  const data = await res.json();

  if (!data.status) {
    return Response.json({ error: data.message || "Payment initialization failed" }, { status: 400 });
  }

  // Save payment reference
  await prisma.order.update({
    where: { id: order.id },
    data: { paymentId: data.data.reference, paymentMethod: "paystack" },
  });

  return Response.json({
    authorization_url: data.data.authorization_url,
    reference: data.data.reference,
    order_id: order.id,
  });
}
