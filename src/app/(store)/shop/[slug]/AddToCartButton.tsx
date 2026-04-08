"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/actions/cart";

export default function AddToCartButton({ productId, isSoldOut }: { productId: string; isSoldOut: boolean }) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleClick() {
    setLoading(true);
    setError("");
    const result = await addToCart(productId);
    setLoading(false);

    if (result?.error) {
      if (result.error.includes("log in")) {
        router.push("/login?redirect=" + window.location.pathname);
        return;
      }
      setError(result.error);
      return;
    }

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      <button
        onClick={handleClick}
        disabled={isSoldOut || loading}
        className={`w-full py-3.5 rounded-xl text-base font-semibold transition-all ${
          isSoldOut
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : added
            ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
            : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/20"
        } disabled:opacity-50`}
      >
        {isSoldOut ? "Sold Out" : loading ? "Adding..." : added ? "Added to Cart!" : "Add to Cart"}
      </button>
      {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
    </div>
  );
}
