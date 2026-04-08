import { prisma } from "@/app/lib/prisma";
import crypto from "crypto";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("x-paystack-signature");

  // Verify webhook signature
  const hash = crypto
    .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY || "")
    .update(body)
    .digest("hex");

  if (hash !== signature) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(body);

  if (event.event === "charge.success") {
    const reference = event.data.reference;

    const order = await prisma.order.findFirst({
      where: { OR: [{ id: reference }, { paymentId: reference }] },
    });

    if (order && order.status === "PENDING") {
      await prisma.order.update({
        where: { id: order.id },
        data: { status: "PAID", paymentId: reference },
      });

      // Clear cart
      await prisma.cartItem.deleteMany({ where: { userId: order.userId } });
    }
  }

  return Response.json({ received: true });
}
