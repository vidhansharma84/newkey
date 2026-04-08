import { prisma } from "@/app/lib/prisma";
import DeleteSubscriberButton from "./DeleteSubscriberButton";

export default async function AdminNewsletter() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { subscribedAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">Newsletter Subscribers</h1>
        <span className="text-sm text-gray-500">{subscribers.length} subscriber{subscribers.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Email</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Subscribed</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Unsubscribed</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr key={sub.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-5 py-3">
                    <span className="text-sm font-medium text-gray-900">{sub.email}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      sub.isActive ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
                    }`}>
                      {sub.isActive ? "Active" : "Unsubscribed"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-gray-500">{new Date(sub.subscribedAt).toLocaleDateString()}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-gray-500">{sub.unsubscribedAt ? new Date(sub.unsubscribedAt).toLocaleDateString() : "-"}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <DeleteSubscriberButton id={sub.id} />
                  </td>
                </tr>
              ))}
              {subscribers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-gray-400">No subscribers yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
