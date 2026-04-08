import AnnouncementForm from "../AnnouncementForm";

export default function NewAnnouncementPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">New Announcement</h1>
      <AnnouncementForm />
    </div>
  );
}
