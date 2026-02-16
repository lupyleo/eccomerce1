"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getShippingFee } =
    useCartStore();

  const totalPrice = getTotalPrice();
  const shippingFee = getShippingFee();
  const finalTotal = totalPrice + shippingFee;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-2">
          장바구니가 비어있습니다
        </h1>
        <p className="text-muted mb-8">
          아직 장바구니에 담은 상품이 없습니다.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
        >
          쇼핑 계속하기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary">
          장바구니 ({items.length})
        </h1>
        <Link
          href="/products"
          className="flex items-center gap-1 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft size={16} />
          쇼핑 계속하기
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              className="flex gap-4 p-4 bg-white border border-border rounded-xl"
            >
              <Link
                href={`/product/${item.product.slug}`}
                className="relative w-24 h-32 sm:w-28 sm:h-36 flex-shrink-0 rounded-lg overflow-hidden bg-surface"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="text-sm font-medium text-primary hover:underline line-clamp-1"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-muted mt-1">
                    {item.selectedColor} / {item.selectedSize.toUpperCase()}
                  </p>
                  <p className="text-sm font-bold text-primary mt-1">
                    {formatPrice(item.product.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity - 1
                        )
                      }
                      className="p-2 hover:bg-surface"
                      aria-label="수량 감소"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor,
                          item.quantity + 1
                        )
                      }
                      className="p-2 hover:bg-surface"
                      aria-label="수량 증가"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-primary">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    <button
                      onClick={() =>
                        removeItem(
                          item.product.id,
                          item.selectedSize,
                          item.selectedColor
                        )
                      }
                      className="p-1.5 text-muted hover:text-red-500 hover:bg-red-50 rounded"
                      aria-label="상품 삭제"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-xl p-6 sticky top-28">
            <h2 className="text-lg font-bold text-primary mb-4">
              주문 요약
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted">상품 금액</span>
                <span className="text-primary">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">배송비</span>
                <span className="text-primary">
                  {shippingFee === 0 ? "무료" : formatPrice(shippingFee)}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="text-xs text-accent">
                  {formatPrice(100000 - totalPrice)} 더 담으면 무료배송
                </p>
              )}
              <hr className="border-border" />
              <div className="flex justify-between">
                <span className="font-semibold text-primary">총 결제금액</span>
                <span className="font-bold text-lg text-primary">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full py-3.5 bg-primary text-white text-center rounded-lg font-semibold text-sm hover:bg-primary-light"
            >
              주문하기
            </Link>

            <div className="mt-4 text-center">
              <p className="text-xs text-muted">
                안전한 결제. 14일 이내 무료 반품.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
