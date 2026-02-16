"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/lib/store";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  const wishlistProducts = products.filter((p) =>
    items.some((item) => item.productId === p.id)
  );

  if (wishlistProducts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Heart size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-2">
          위시리스트가 비어있습니다
        </h1>
        <p className="text-muted mb-8">
          하트 아이콘을 눌러 마음에 드는 상품을 저장해 보세요.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
        >
          상품 둘러보기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-8">
        위시리스트 ({wishlistProducts.length})
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlistProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
