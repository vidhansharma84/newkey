import { prisma } from "@/app/lib/prisma";
import SettingsForm from "./SettingsForm";

export default async function AdminSettings() {
  const settings = await prisma.siteSetting.findMany({
    orderBy: { key: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Site Settings</h1>
      <SettingsForm
        initialSettings={settings.map((s) => ({
          id: s.id,
          key: s.key,
          value: s.value,
        }))}
      />
    </div>
  );
}
