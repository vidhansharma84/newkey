"use client";

import { removeFromCart, updateCartQuantity } from "@/app/actions/cart";
import { useRouter } from "next/navigation";

type CartItemProps = {
  item: {
    id: string;
    quantity: number;
    product: {
      title: string;
      salePrice: unknown;
      gradient: string;
      imageUrl: string | null;
    };
  };
};

export default function CartItemRow({ item }: CartItemProps) {
  const router = useRouter();

  async function handleRemove() {
    await removeFromCart(item.id);
    router.refresh();
  }

  async function handleQuantity(qty: number) {
    await updateCartQuantity(item.id, qty);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-4 p-4">
      {item.product.imageUrl ? (
        <img src={item.product.imageUrl} alt={item.product.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
      ) : (
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.product.gradient} flex-shrink-0`} />
      )}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.title}</h3>
        <p className="text-sm text-gray-500">${Number(item.product.salePrice).toFixed(2)} each</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => handleQuantity(item.quantity - 1)} className="w-8 h-8 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm">-</button>
        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
        <button onClick={() => handleQuantity(item.quantity + 1)} className="w-8 h-8 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm">+</button>
      </div>
      <p className="text-sm font-bold text-gray-900 w-20 text-right">${(Number(item.product.salePrice) * item.quantity).toFixed(2)}</p>
      <button onClick={handleRemove} className="text-gray-400 hover:text-red-500 p-1">
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
