import { prisma } from "@/app/lib/prisma";
import Link from "next/link";

export default async function AdminAnnouncements() {
  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">Announcements</h1>
        <Link
          href="/admin/announcements/new"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all"
        >
          + Add Announcement
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Text</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Link</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Dates</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {announcements.map((ann) => (
                <tr key={ann.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-5 py-3">
                    <p className="text-sm font-medium text-gray-900 truncate max-w-xs">{ann.text}</p>
                  </td>
                  <td className="px-5 py-3">
                    {ann.linkText ? (
                      <span className="text-sm text-gray-600">{ann.linkText}</span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      ann.isActive ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
                    }`}>
                      {ann.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="text-xs text-gray-500">
                      {ann.startDate && <span>From: {new Date(ann.startDate).toLocaleDateString()}</span>}
                      {ann.startDate && ann.endDate && <span> | </span>}
                      {ann.endDate && <span>To: {new Date(ann.endDate).toLocaleDateString()}</span>}
                      {!ann.startDate && !ann.endDate && <span>-</span>}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/admin/announcements/${ann.id}`}
                      className="text-sm text-cyan-600 hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
              {announcements.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-gray-400">No announcements yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
