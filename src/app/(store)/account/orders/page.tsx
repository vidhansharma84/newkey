import { requireAuth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import Link from "next/link";
import StoreHeader from "@/app/components/StoreHeader";
import CancelOrderButton from "./CancelOrderButton";

export default async function OrdersPage() {
  const session = await requireAuth();

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <p className="text-gray-400 mb-4">No orders yet</p>
            <Link href="/shop" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">Browse Products</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Order #{order.id.slice(-8)}</p>
                    <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === "PAID" || order.status === "FULFILLED" ? "bg-green-50 text-green-600" :
                      order.status === "PENDING" ? "bg-yellow-50 text-yellow-600" :
                      "bg-red-50 text-red-600"
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-lg font-bold text-gray-900">${Number(order.total).toFixed(2)}</span>
                  </div>
                </div>
                {order.status === "PENDING" && (
                  <div className="mb-4">
                    <CancelOrderButton orderId={order.id} />
                  </div>
                )}
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      {item.product.imageUrl ? (
                        <img src={item.product.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                      ) : (
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.product.gradient} flex-shrink-0`} />
                      )}
                      <span className="text-sm text-gray-600 line-clamp-1 flex-1">{item.product.title}</span>
                      <span className="text-sm text-gray-400">x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
