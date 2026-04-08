import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import FAQForm from "../FAQForm";

export default async function EditFAQPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const faq = await prisma.fAQ.findUnique({ where: { id } });

  if (!faq) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit FAQ</h1>
      <FAQForm
        initialData={{
          id: faq.id,
          question: faq.question,
          answer: faq.answer,
          sortOrder: faq.sortOrder,
          isActive: faq.isActive,
        }}
      />
    </div>
  );
}
