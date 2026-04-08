import Link from "next/link";
import StoreHeader from "@/app/components/StoreHeader";

type Product = {
  id: string;
  title: string;
  slug: string;
  salePrice: unknown;
  regularPrice: unknown;
  status: string;
  gradient: string;
  platform: string | null;
  imageUrl: string | null;
  category: { name: string };
};

type Category = {
  name: string;
  slug: string;
  description: string | null;
  colorIconBg: string | null;
  icon: string | null;
} | null;

export default function CategoryPage({ products, category }: { products: Product[]; category: Category }) {
  if (!category) return <div className="min-h-screen flex items-center justify-center text-gray-500">Category not found</div>;

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-4 mb-8">
          {category.colorIconBg && category.icon && (
            <div className={`w-12 h-12 rounded-xl ${category.colorIconBg} flex items-center justify-center`}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d={category.icon} />
              </svg>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">{category.name}</h1>
            {category.description && <p className="text-gray-500 mt-1">{category.description}</p>}
            <p className="text-sm text-gray-400">{products.length} products</p>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-2">Coming soon!</p>
            <p className="text-gray-400 text-sm">We're working on amazing automations for this category.</p>
            <Link href="/shop" className="inline-block mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => {
              const isSoldOut = product.status === "SOLD_OUT";
              const discount = Math.round((1 - Number(product.salePrice) / Number(product.regularPrice)) * 100);

              return (
                <Link key={product.id} href={`/shop/${product.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <div className={`relative aspect-[4/3] ${product.imageUrl ? "" : `bg-gradient-to-br ${product.gradient}`}`}>
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <>
                        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "20px 20px" }} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>
                      </>
                    )}
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide uppercase backdrop-blur-md z-10 ${isSoldOut ? "bg-black/60 text-white" : "bg-white/90 text-emerald-600 shadow-sm"}`}>
                      {isSoldOut ? "Sold out" : "Sale"}
                    </span>
                    {!isSoldOut && (
                      <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-red-500 text-white text-[10px] font-bold z-10">{discount}% OFF</span>
                    )}
                  </div>
                  <div className="p-4 space-y-2">
                    {product.platform && (
                      <span className="inline-flex text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-600">{product.platform}</span>
                    )}
                    <h3 className="text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-cyan-600 transition-colors min-h-[2.25rem]">{product.title}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-gray-900">${Number(product.salePrice).toFixed(2)}</span>
                      <span className="text-xs text-gray-400 line-through">${Number(product.regularPrice).toFixed(2)}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
