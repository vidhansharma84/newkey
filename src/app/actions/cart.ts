"use server";

import { prisma } from "@/app/lib/prisma";
import { getSession } from "@/app/lib/auth";
import { revalidatePath } from "next/cache";

export async function addToCart(productId: string) {
  const session = await getSession();
  if (!session) {
    return { error: "Please log in to add items to cart" };
  }

  await prisma.cartItem.upsert({
    where: { userId_productId: { userId: session.user.id, productId } },
    update: { quantity: { increment: 1 } },
    create: { userId: session.user.id, productId, quantity: 1 },
  });

  revalidatePath("/");
  return { success: true };
}

export async function removeFromCart(itemId: string) {
  const session = await getSession();
  if (!session) return { error: "Not authenticated" };

  await prisma.cartItem.delete({ where: { id: itemId } });
  revalidatePath("/");
  return { success: true };
}

export async function updateCartQuantity(itemId: string, quantity: number) {
  const session = await getSession();
  if (!session) return { error: "Not authenticated" };

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
  }

  revalidatePath("/");
  return { success: true };
}

export async function getCartItems() {
  const session = await getSession();
  if (!session) return [];

  return prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: "asc" },
  });
}
