import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import TestimonialForm from "../TestimonialForm";

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const testimonial = await prisma.testimonial.findUnique({ where: { id } });

  if (!testimonial) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit Testimonial</h1>
      <TestimonialForm
        initialData={{
          id: testimonial.id,
          name: testimonial.name,
          role: testimonial.role,
          initials: testimonial.initials,
          rating: testimonial.rating,
          quote: testimonial.quote,
          avatarBg: testimonial.avatarBg,
          isActive: testimonial.isActive,
          sortOrder: testimonial.sortOrder,
        }}
      />
    </div>
  );
}
