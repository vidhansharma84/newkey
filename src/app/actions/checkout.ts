"use server";

import { prisma } from "@/app/lib/prisma";
import { requireAuth } from "@/app/lib/auth";
import { redirect } from "next/navigation";

export async function createOrder(): Promise<void> {
  const session = await requireAuth();

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    redirect("/cart");
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.product.salePrice) * item.quantity,
    0
  );

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      subtotal,
      total: subtotal,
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

  // Clear cart
  await prisma.cartItem.deleteMany({ where: { userId: session.user.id } });

  redirect(`/account/orders?success=${order.id}`);
}

export async function cancelOrder(orderId: string) {
  const session = await requireAuth();

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: session.user.id, status: "PENDING" },
  });

  if (!order) {
    return { error: "Order not found or cannot be cancelled" };
  }

  await prisma.orderItem.deleteMany({ where: { orderId: order.id } });
  await prisma.order.delete({ where: { id: order.id } });

  return { success: true };
}
