"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaystackButton({ amount }: { amount: number }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handlePay() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/payments/initialize", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Payment failed");
        setLoading(false);
        return;
      }

      // Redirect to Paystack checkout
      window.location.href = data.authorization_url;
    } catch {
      setError("Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handlePay}
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-base font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Processing...
          </>
        ) : (
          <>Pay GHS {amount.toFixed(2)} with Paystack</>
        )}
      </button>
      {error && <p className="text-sm text-red-500 mt-3 text-center">{error}</p>}
    </div>
  );
}
