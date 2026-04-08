import { prisma } from "@/app/lib/prisma";
import Link from "next/link";

export default async function AdminCategories() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">Categories</h1>
        <Link href="/admin/categories/new" className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all">
          + Add Category
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/admin/categories/${cat.id}`} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-all group">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg ${cat.colorIconBg || "bg-gray-200"} flex items-center justify-center`}>
                {cat.icon && (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d={cat.icon} />
                  </svg>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-cyan-600 transition-colors">{cat.name}</h3>
                <p className="text-xs text-gray-400">{cat.slug}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{cat._count.products} products</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cat.isActive ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"}`}>
                {cat.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
