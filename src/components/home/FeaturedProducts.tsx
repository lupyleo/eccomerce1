"use client";

import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.isFeatured);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight">
            추천 상품
          </h2>
          <p className="text-muted mt-2">엄선된 스타일을 만나보세요</p>
        </div>
        <Link
          href="/products"
          className="text-sm font-medium text-accent hover:text-accent-light tracking-wide"
        >
          전체보기
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
