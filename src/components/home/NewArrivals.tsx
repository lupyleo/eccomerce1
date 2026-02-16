"use client";

import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function NewArrivals() {
  const newProducts = products
    .filter((p) => p.isNew)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  return (
    <section className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight">
              신상품
            </h2>
            <p className="text-muted mt-2">
              방금 입고된 새로운 스타일
            </p>
          </div>
          <Link
            href="/products?sort=newest"
            className="text-sm font-medium text-accent hover:text-accent-light tracking-wide"
          >
            신상 전체보기
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
