"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  ChevronRight,
  Check,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";
import { products } from "@/data/products";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore, useWishlistStore } from "@/lib/store";
import ProductCard from "@/components/product/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const product = products.find((p) => p.slug === slug);
  const addItem = useCartStore((s) => s.addItem);
  const { isInWishlist, toggleItem } = useWishlistStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">상품을 찾을 수 없습니다</h1>
        <p className="text-muted mt-2 mb-6">
          요청하신 상품이 존재하지 않습니다.
        </p>
        <Link
          href="/products"
          className="text-accent hover:underline font-medium"
        >
          상품 둘러보기
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize, selectedColor);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter(
      (p) => p.categoryId === product.categoryId && p.id !== product.id
    )
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-primary">
          홈
        </Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-primary">
          전체 상품
        </Link>
        <ChevronRight size={14} />
        <Link
          href={`/products?category=${product.category.slug}`}
          className="hover:text-primary"
        >
          {product.category.name}
        </Link>
        <ChevronRight size={14} />
        <span className="text-primary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-surface mb-4">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.originalPrice && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                -{calculateDiscount(product.originalPrice, product.price)}%
              </span>
            )}
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === i
                      ? "border-primary"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} 이미지 ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-6">
            <p className="text-sm text-muted mb-1">{product.category.name}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.rating} ({product.reviewCount}개 리뷰)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-primary mb-3">
              색상{selectedColor && `: ${product.colors.find((c) => c.value === selectedColor)?.name}`}
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() =>
                    color.available && setSelectedColor(color.value)
                  }
                  disabled={!color.available}
                  className={`relative w-10 h-10 rounded-full border-2 ${
                    selectedColor === color.value
                      ? "border-primary ring-2 ring-offset-2 ring-primary"
                      : "border-gray-200 hover:border-gray-400"
                  } ${!color.available ? "opacity-30 cursor-not-allowed" : ""}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor === color.value && (
                    <Check
                      size={16}
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
                        color.hex === "#FFFFFF" || color.hex === "#FFFDD0" || color.hex === "#FAF0E6" || color.hex === "#F7E7CE"
                          ? "text-primary"
                          : "text-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-primary mb-3">사이즈</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() =>
                    size.available && setSelectedSize(size.value)
                  }
                  disabled={!size.available}
                  className={`px-4 py-2 border rounded-lg text-sm font-medium ${
                    selectedSize === size.value
                      ? "border-primary bg-primary text-white"
                      : size.available
                      ? "border-border text-primary hover:border-primary"
                      : "border-border text-gray-300 cursor-not-allowed line-through"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-primary mb-3">
              수량
            </h3>
            <div className="inline-flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-surface"
                aria-label="수량 감소"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-surface"
                aria-label="수량 증가"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-lg font-semibold text-sm transition-all ${
                addedToCart
                  ? "bg-green-600 text-white"
                  : !selectedSize || !selectedColor
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-primary text-white hover:bg-primary-light"
              }`}
            >
              {addedToCart ? (
                <>
                  <Check size={18} />
                  장바구니에 담았습니다
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  장바구니 담기
                </>
              )}
            </button>
            <button
              onClick={() => toggleItem(product.id)}
              className={`p-3.5 border rounded-lg ${
                wishlisted
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-border hover:bg-surface"
              }`}
              aria-label={
                wishlisted ? "위시리스트에서 제거" : "위시리스트에 추가"
              }
            >
              <Heart
                size={20}
                className={wishlisted ? "fill-red-500" : ""}
              />
            </button>
          </div>

          {/* Validation message */}
          {(!selectedSize || !selectedColor) && (
            <p className="text-xs text-red-500 mb-6 -mt-4">
              장바구니에 담으려면 {!selectedColor ? "색상" : ""}{!selectedColor && !selectedSize ? "과 " : ""}{!selectedSize ? "사이즈" : ""}를 선택해 주세요.
            </p>
          )}

          {/* Shipping Info */}
          <div className="border-t border-border pt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm text-muted">
              <Truck size={18} />
              <span>10만원 이상 구매 시 무료배송</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <RotateCcw size={18} />
              <span>14일 이내 무료 반품</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <Shield size={18} />
              <span>안전 결제 및 구매자 보호</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-xl font-bold text-primary mb-6">
            함께 보면 좋은 상품
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
