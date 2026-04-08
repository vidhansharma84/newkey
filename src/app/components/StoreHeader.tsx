import Link from "next/link";
import { getSession } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import SearchModal from "./SearchModal";

export default async function StoreHeader() {
  const session = await getSession();
  const cartCount = session
    ? await prisma.cartItem.count({ where: { userId: session.user.id } })
    : 0;

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2.5}>
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900 font-[family-name:var(--font-space-grotesk)]">
            Newkey<span className="text-cyan-500">.ai</span>
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden sm:flex items-center gap-6">
          <Link href="/shop" className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">Shop</Link>
          <Link href="/video-automation" className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">Video</Link>
          <Link href="/blog-automation" className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">Blog</Link>
          <Link href="/contact" className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">Contact</Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <SearchModal />

          {/* User */}
          {session ? (
            <Link href="/account" className="text-gray-400 hover:text-gray-900 transition-colors" title="My Account">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          ) : (
            <Link href="/login" className="text-gray-400 hover:text-gray-900 transition-colors" title="Sign In">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          )}

          {/* Cart */}
          <Link href="/cart" className="relative text-gray-400 hover:text-gray-900 transition-colors" title="Cart">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6h18" strokeLinecap="round" />
              <path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 min-w-[18px] rounded-full bg-cyan-500 text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
