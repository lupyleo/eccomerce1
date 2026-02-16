"use client";

import { useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  if (!query.trim()) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Search size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-2">
          상품 검색
        </h1>
        <p className="text-muted">
          상단 검색바를 이용해 원하는 상품을 찾아보세요.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary">
          검색 결과
        </h1>
        <p className="text-muted mt-1 text-sm">
          &ldquo;{query}&rdquo;에 대한 검색 결과 {results.length}건
        </p>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-20">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-muted text-lg mb-2">검색 결과가 없습니다</p>
          <p className="text-muted text-sm mb-6">
            다른 키워드로 검색하거나 카테고리를 둘러보세요.
          </p>
          <Link
            href="/products"
            className="text-accent hover:underline font-medium text-sm"
          >
            전체 상품 보기
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">불러오는 중...</div>}>
      <SearchContent />
    </Suspense>
  );
}
