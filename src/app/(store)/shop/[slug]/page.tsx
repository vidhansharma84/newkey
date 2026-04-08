import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import StoreHeader from "@/app/components/StoreHeader";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product || !product.isActive) notFound();

  const isSoldOut = product.status === "SOLD_OUT";
  const discount = Math.round((1 - Number(product.salePrice) / Number(product.regularPrice)) * 100);
  const downloads = product.downloadCount || Math.floor(Number(product.salePrice) * 1.7 + 47);

  // Related products
  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, isActive: true, id: { not: product.id } },
    take: 4,
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className={`aspect-square rounded-2xl ${product.imageUrl ? "" : `bg-gradient-to-br ${product.gradient}`} relative overflow-hidden`}>
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
            ) : (
              <>
                <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                <div className="absolute top-4 right-4 w-24 h-24 border border-white/20 rounded-full" />
                <div className="absolute bottom-6 left-5 w-16 h-16 border border-white/10 rounded-2xl rotate-12" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg">
                    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </>
            )}
            {!isSoldOut && (
              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-red-500 text-white text-sm font-bold">{discount}% OFF</span>
            )}
            {isSoldOut && (
              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-black/60 text-white text-sm font-bold">Sold Out</span>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-600 text-xs font-semibold">{product.category.name}</span>
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold">{product.badge}</span>
                )}
                {product.platform && (
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">{product.platform}</span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)] leading-tight">{product.title}</h1>
              {product.subtitle && <p className="text-gray-500 mt-2">{product.subtitle}</p>}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth={1}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">{Number(product.rating).toFixed(1)}</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">{downloads} downloads</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">${Number(product.salePrice).toFixed(2)}</span>
              <span className="text-lg text-gray-400 line-through">${Number(product.regularPrice).toFixed(2)}</span>
              {!isSoldOut && <span className="px-2 py-0.5 rounded-lg bg-red-50 text-red-600 text-sm font-semibold">Save {discount}%</span>}
            </div>

            {/* Add to Cart */}
            <AddToCartButton productId={product.id} isSoldOut={isSoldOut} />

            {/* Features */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              {["Instant Download", "Setup Guide Included", "Lifetime Access", "Free Updates"].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#06b6d4" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm text-gray-600">{feat}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            {(product.tags as string[]).length > 0 && (
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider font-medium">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {(product.tags as string[]).map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg bg-gray-100 text-xs text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mt-12 bg-white rounded-2xl border border-gray-100 p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 font-[family-name:var(--font-space-grotesk)]">Description</h2>
            <div className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: product.description }} />
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((rel) => (
                <Link key={rel.id} href={`/shop/${rel.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
                  <div className={`aspect-[4/3] relative ${rel.imageUrl ? "" : `bg-gradient-to-br ${rel.gradient}`}`}>
                    {rel.imageUrl ? (
                      <img src={rel.imageUrl} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="text-xs font-semibold text-gray-900 line-clamp-2 group-hover:text-cyan-600 transition-colors">{rel.title}</h3>
                    <p className="text-sm font-bold text-gray-900 mt-1">${Number(rel.salePrice).toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
