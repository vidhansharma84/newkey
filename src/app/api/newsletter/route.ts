import { prisma } from "@/app/lib/prisma";
import { newsletterSchema } from "@/app/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email: parsed.data.email },
    });

    if (existing) {
      if (!existing.isActive) {
        await prisma.newsletterSubscriber.update({
          where: { email: parsed.data.email },
          data: { isActive: true, unsubscribedAt: null },
        });
      }
      return Response.json({ success: true });
    }

    await prisma.newsletterSubscriber.create({
      data: { email: parsed.data.email },
    });

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
