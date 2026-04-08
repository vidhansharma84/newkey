import { prisma } from "@/app/lib/prisma";
import StoreHeader from "@/app/components/StoreHeader";

export default async function AffiliatesPage() {
  const page = await prisma.page.findUnique({ where: { slug: "affiliates" } });

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 font-[family-name:var(--font-space-grotesk)]">Affiliate Program</h1>
        {page ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 prose prose-gray max-w-none" dangerouslySetInnerHTML={{ __html: page.content }} />
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400">
            <p>Content coming soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
