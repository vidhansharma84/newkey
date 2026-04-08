import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import AnnouncementForm from "../AnnouncementForm";

export default async function EditAnnouncementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const announcement = await prisma.announcement.findUnique({ where: { id } });

  if (!announcement) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit Announcement</h1>
      <AnnouncementForm
        initialData={{
          id: announcement.id,
          text: announcement.text,
          linkText: announcement.linkText || "",
          linkUrl: announcement.linkUrl || "",
          isActive: announcement.isActive,
          startDate: announcement.startDate ? announcement.startDate.toISOString().split("T")[0] : "",
          endDate: announcement.endDate ? announcement.endDate.toISOString().split("T")[0] : "",
        }}
      />
    </div>
  );
}
