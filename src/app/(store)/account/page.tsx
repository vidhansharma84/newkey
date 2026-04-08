import { requireAuth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import StoreHeader from "@/app/components/StoreHeader";

export default async function AccountPage() {
  const session = await requireAuth();
  const user = session.user;

  const [orders, cartItems, totalSpent] = await Promise.all([
    prisma.order.findMany({
      where: { userId: user.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.cartItem.findMany({
      where: { userId: user.id },
      include: { product: true },
    }),
    prisma.order.aggregate({
      where: { userId: user.id, status: { in: ["PAID", "FULFILLED"] } },
      _sum: { total: true },
    }),
  ]);

  // Get all purchased products (from fulfilled/paid orders)
  const purchasedProducts = orders
    .filter((o) => o.status === "PAID" || o.status === "FULFILLED")
    .flatMap((o) => o.items.map((item) => ({ ...item.product, orderedAt: o.createdAt, orderId: o.id })));

  // Unique purchased products
  const uniquePurchased = purchasedProducts.filter(
    (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i
  );

  const pendingOrders = orders.filter((o) => o.status === "PENDING");

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <StoreHeader />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-cyan-500/20">
                {(user.name || user.email).charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">
                  {user.name || "Welcome back!"}
                </h1>
                <p className="text-sm text-gray-500">{user.email}</p>
                <p className="text-xs text-gray-400 mt-0.5">Member since {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
              </div>
            </div>
            <form action={logoutAction}>
              <button type="submit" className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-500 hover:text-red-500 hover:border-red-200 transition-colors">
                Logout
              </button>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#06b6d4" strokeWidth={2}>
                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-gray-400">Products</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{uniquePurchased.length}</p>
            <p className="text-[11px] text-gray-400">purchased</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#f97316" strokeWidth={2}>
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-gray-400">Orders</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
            <p className="text-[11px] text-gray-400">total</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth={2}>
                  <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-gray-400">Spent</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">${Number(totalSpent._sum.total || 0).toFixed(0)}</p>
            <p className="text-[11px] text-gray-400">lifetime</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#a855f7" strokeWidth={2}>
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-xs text-gray-400">Downloads</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{uniquePurchased.length}</p>
            <p className="text-[11px] text-gray-400">available</p>
          </div>
        </div>

        {/* Pending Orders Alert */}
        {pendingOrders.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#f59e0b" strokeWidth={2}>
                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-amber-800">You have {pendingOrders.length} pending order{pendingOrders.length > 1 ? "s" : ""}</p>
              <p className="text-xs text-amber-600">Complete payment to access your automation templates.</p>
            </div>
            <Link href="/account/orders" className="ml-auto text-xs font-semibold text-amber-700 hover:text-amber-900 shrink-0">View &rarr;</Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Products / Downloads */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 font-[family-name:var(--font-space-grotesk)]">My Products</h2>
                {uniquePurchased.length > 0 && (
                  <span className="text-xs text-gray-400">{uniquePurchased.length} template{uniquePurchased.length !== 1 ? "s" : ""}</span>
                )}
              </div>

              {uniquePurchased.length === 0 ? (
                <div className="p-10 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-50 flex items-center justify-center">
                    <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-gray-300">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-700 mb-1">No products yet</p>
                  <p className="text-xs text-gray-400 mb-4">Purchase automation templates to see them here</p>
                  <Link href="/shop" className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20">
                    Browse Templates
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {uniquePurchased.map((product) => (
                    <div key={product.id} className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0 shadow-sm" />
                      ) : (
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <Link href={`/shop/${product.slug}`} className="text-sm font-medium text-gray-900 hover:text-cyan-600 transition-colors line-clamp-1">
                          {product.title}
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Purchased {new Date(product.orderedAt).toLocaleDateString()}
                          {product.platform && <span> &middot; {product.platform}</span>}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-semibold">Owned</span>
                        <button className="w-8 h-8 rounded-lg bg-cyan-50 hover:bg-cyan-100 flex items-center justify-center transition-colors" title="Download">
                          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#06b6d4" strokeWidth={2}>
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Cart Preview */}
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">Cart</h3>
                {cartItems.length > 0 && (
                  <Link href="/cart" className="text-xs text-cyan-600 hover:underline">View cart</Link>
                )}
              </div>
              {cartItems.length === 0 ? (
                <div className="p-5 text-center">
                  <p className="text-xs text-gray-400">Your cart is empty</p>
                </div>
              ) : (
                <div className="p-3 space-y-2">
                  {cartItems.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      {item.product.imageUrl ? (
                        <img src={item.product.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                      ) : (
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.product.gradient} flex-shrink-0`} />
                      )}
                      <p className="text-xs text-gray-700 line-clamp-1 flex-1">{item.product.title}</p>
                      <p className="text-xs font-semibold text-gray-900">${Number(item.product.salePrice).toFixed(0)}</p>
                    </div>
                  ))}
                  {cartItems.length > 3 && (
                    <p className="text-xs text-gray-400 text-center">+{cartItems.length - 3} more</p>
                  )}
                  <Link href="/checkout" className="block w-full py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold text-center mt-2">
                    Checkout — ${cartItems.reduce((s, i) => s + Number(i.product.salePrice) * i.quantity, 0).toFixed(2)}
                  </Link>
                </div>
              )}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl border border-gray-100">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">Recent Orders</h3>
                {orders.length > 0 && (
                  <Link href="/account/orders" className="text-xs text-cyan-600 hover:underline">View all</Link>
                )}
              </div>
              {orders.length === 0 ? (
                <div className="p-5 text-center">
                  <p className="text-xs text-gray-400">No orders yet</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {orders.slice(0, 5).map((order) => (
                    <Link key={order.id} href="/account/orders" className="flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors">
                      <div>
                        <p className="text-xs font-medium text-gray-900">Order #{order.id.slice(-6)}</p>
                        <p className="text-[11px] text-gray-400">{new Date(order.createdAt).toLocaleDateString()} &middot; {order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-900">${Number(order.total).toFixed(2)}</p>
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          order.status === "PAID" || order.status === "FULFILLED" ? "bg-green-50 text-green-600" :
                          order.status === "PENDING" ? "bg-amber-50 text-amber-600" :
                          "bg-red-50 text-red-600"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-1">
              <Link href="/shop" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-cyan-600 transition-colors">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Browse Templates
              </Link>
              <Link href="/account/orders" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-cyan-600 transition-colors">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Order History
              </Link>
              <Link href="/contact" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-cyan-600 transition-colors">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Get Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
