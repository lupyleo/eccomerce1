"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useWishlistStore } from "@/lib/store";
import { useAuthStore } from "@/lib/store";
import { categories } from "@/data/products";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const totalItems = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-white text-center py-2 text-xs tracking-wide">
        10만원 이상 구매 시 무료배송 | 신규 회원 10% 웰컴 쿠폰 지급
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴 열기/닫기"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold tracking-widest text-primary"
          >
            STYLEHAUS
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              href="/products"
              className="text-sm font-medium text-primary hover:text-accent tracking-wide"
            >
              전체 상품
            </Link>
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="text-sm font-medium text-muted hover:text-primary tracking-wide"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-surface rounded-full"
              aria-label="검색"
            >
              <Search size={20} />
            </button>

            <Link
              href="/wishlist"
              className="p-2 hover:bg-surface rounded-full relative"
              aria-label="위시리스트"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="p-2 hover:bg-surface rounded-full relative"
              aria-label="장바구니"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-1">
                <Link
                  href="/mypage"
                  className="p-2 hover:bg-surface rounded-full"
                  aria-label="마이페이지"
                >
                  <User size={20} />
                </Link>
                <button
                  onClick={logout}
                  className="hidden sm:block p-2 hover:bg-surface rounded-full text-muted"
                  aria-label="로그아웃"
                  title={`${user?.name}님으로 로그인 중`}
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="p-2 hover:bg-surface rounded-full"
                aria-label="로그인"
              >
                <User size={20} />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar (expandable) */}
      {isSearchOpen && (
        <div className="border-t border-border bg-white animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="상품명, 브랜드, 스타일로 검색..."
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent text-sm"
                autoFocus
              />
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <Link
              href="/products"
              className="block px-4 py-3 text-sm font-medium hover:bg-surface rounded-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              전체 상품
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="block px-4 py-3 text-sm text-muted hover:bg-surface hover:text-primary rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            {isAuthenticated ? (
              <>
                <Link
                  href="/mypage"
                  className="block px-4 py-3 text-sm font-medium hover:bg-surface rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  마이페이지
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-sm text-muted hover:bg-surface rounded-lg"
                >
                  로그아웃
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="block px-4 py-3 text-sm font-medium hover:bg-surface rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                로그인 / 회원가입
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
