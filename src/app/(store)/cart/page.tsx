import { getCartItems } from "@/app/actions/cart";
import { getSession } from "@/app/lib/auth";
import Link from "next/link";
import CartItemRow from "./CartItemRow";
import StoreHeader from "@/app/components/StoreHeader";

export default async function CartPage() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please log in to view your cart.</p>
          <Link href="/login?redirect=/cart" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">Sign In</Link>
        </div>
      </div>
    );
  }

  const items = await getCartItems();
  const subtotal = items.reduce((sum, item) => sum + Number(item.product.salePrice) * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Your Cart</h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <p className="text-gray-400 mb-4">Your cart is empty</p>
            <Link href="/shop" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold">Browse Products</Link>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>

            <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-xl font-bold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <Link
                href="/checkout"
                className="block w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-center font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/20 transition-all"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
