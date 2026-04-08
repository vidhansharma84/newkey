import { getCartItems } from "@/app/actions/cart";
import { requireAuth } from "@/app/lib/auth";
import Link from "next/link";
import PaystackButton from "./PaystackButton";
import StoreHeader from "@/app/components/StoreHeader";

export default async function CheckoutPage() {
  await requireAuth();
  const items = await getCartItems();
  const subtotal = items.reduce((sum, item) => sum + Number(item.product.salePrice) * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link href="/shop" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Checkout</h1>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {item.product.imageUrl ? (
                    <img src={item.product.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  ) : (
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.product.gradient} flex-shrink-0`} />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.title}</p>
                    <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900">${(Number(item.product.salePrice) * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Paystack Payment */}
        <PaystackButton amount={subtotal} />

        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-gray-400">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Secured by Paystack. Digital products delivered instantly after payment.</span>
        </div>
      </div>
    </div>
  );
}
