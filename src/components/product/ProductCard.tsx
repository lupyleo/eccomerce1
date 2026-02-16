"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useWishlistStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, toggleItem } = useWishlistStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group relative">
      {/* Image Container */}
      <Link href={`/product/${product.slug}`} className="block relative aspect-[3/4] rounded-lg overflow-hidden bg-surface">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
              -{calculateDiscount(product.originalPrice, product.price)}%
            </span>
          )}
        </div>
      </Link>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleItem(product.id);
        }}
        className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white shadow-sm z-10"
        aria-label={wishlisted ? "위시리스트에서 제거" : "위시리스트에 추가"}
      >
        <Heart
          size={16}
          className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"}
        />
      </button>

      {/* Product Info */}
      <div className="mt-3">
        <p className="text-xs text-muted mb-1">{product.category.name}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-primary line-clamp-1 hover:underline">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <Star size={12} className="fill-accent text-accent" />
          <span className="text-xs text-muted">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Color swatches */}
        <div className="flex items-center gap-1 mt-2">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.value}
              className="w-3 h-3 rounded-full border border-gray-200"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-[10px] text-muted">
              +{product.colors.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
