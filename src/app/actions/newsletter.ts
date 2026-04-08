"use server";

import { prisma } from "@/app/lib/prisma";
import { newsletterSchema } from "@/app/lib/validation";

export async function subscribeAction(
  _prev: { error?: string; success?: boolean },
  formData: FormData
) {
  const parsed = newsletterSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { email } = parsed.data;

  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
  if (existing) {
    if (!existing.isActive) {
      await prisma.newsletterSubscriber.update({
        where: { email },
        data: { isActive: true, unsubscribedAt: null },
      });
    }
    return { success: true };
  }

  await prisma.newsletterSubscriber.create({ data: { email } });
  return { success: true };
}
