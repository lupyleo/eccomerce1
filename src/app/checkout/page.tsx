"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, CreditCard, Building, ChevronLeft, Check } from "lucide-react";
import { useCartStore, useAuthStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Address } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, getShippingFee, clearCart } = useCartStore();
  const { isAuthenticated, user, addOrder } = useAuthStore();

  const [address, setAddress] = useState<Address>(
    user?.address || {
      zipCode: "",
      city: "",
      district: "",
      street: "",
      detail: "",
    }
  );

  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState("");

  const totalPrice = getTotalPrice();
  const shippingFee = getShippingFee();
  const finalTotal = totalPrice + shippingFee;

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-2">
          결제할 상품이 없습니다
        </h1>
        <p className="text-muted mb-8">먼저 장바구니에 상품을 담아주세요.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
        >
          쇼핑하러 가기
        </Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-primary mb-2">
          주문이 완료되었습니다!
        </h1>
        <p className="text-muted mb-2">
          주문해 주셔서 감사합니다. 주문번호는 다음과 같습니다:
        </p>
        <p className="text-lg font-bold text-accent mb-8">{orderId}</p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/mypage"
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
          >
            주문내역 보기
          </Link>
          <Link
            href="/products"
            className="px-6 py-3 border border-border rounded-lg font-semibold text-sm hover:bg-surface"
          >
            쇼핑 계속하기
          </Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));

    const order = addOrder({
      items: items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity,
        size: item.selectedSize,
        color: item.selectedColor,
      })),
      shippingAddress: address,
      status: "pending",
      totalAmount: finalTotal,
      shippingFee: shippingFee,
      paymentMethod: paymentMethod === "credit-card" ? "신용카드" : "무통장입금",
    });

    setOrderId(order.id);
    clearCart();
    setIsProcessing(false);
    setOrderComplete(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-8">
        <Link
          href="/cart"
          className="flex items-center gap-1 text-sm text-muted hover:text-primary"
        >
          <ChevronLeft size={16} />
          장바구니로 돌아가기
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-8">
        주문/결제
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Address */}
          <section className="bg-white border border-border rounded-xl p-6">
            <h2 className="text-lg font-bold text-primary mb-4">
              배송지 정보
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  우편번호
                </label>
                <input
                  type="text"
                  value={address.zipCode}
                  onChange={(e) =>
                    setAddress({ ...address, zipCode: e.target.value })
                  }
                  placeholder="06100"
                  className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  시/도
                </label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) =>
                    setAddress({ ...address, city: e.target.value })
                  }
                  placeholder="서울특별시"
                  className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  시/군/구
                </label>
                <input
                  type="text"
                  value={address.district}
                  onChange={(e) =>
                    setAddress({ ...address, district: e.target.value })
                  }
                  placeholder="강남구"
                  className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  도로명 주소
                </label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) =>
                    setAddress({ ...address, street: e.target.value })
                  }
                  placeholder="테헤란로 123"
                  className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-muted mb-1.5">
                  상세 주소
                </label>
                <input
                  type="text"
                  value={address.detail}
                  onChange={(e) =>
                    setAddress({ ...address, detail: e.target.value })
                  }
                  placeholder="아파트 1501호"
                  className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white border border-border rounded-xl p-6">
            <h2 className="text-lg font-bold text-primary mb-4">
              결제 수단
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-surface has-[:checked]:border-primary has-[:checked]:bg-surface">
                <input
                  type="radio"
                  name="payment"
                  value="credit-card"
                  checked={paymentMethod === "credit-card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-primary"
                />
                <CreditCard size={20} className="text-muted" />
                <span className="text-sm font-medium">신용/체크카드</span>
              </label>
              <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-surface has-[:checked]:border-primary has-[:checked]:bg-surface">
                <input
                  type="radio"
                  name="payment"
                  value="bank-transfer"
                  checked={paymentMethod === "bank-transfer"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-primary"
                />
                <Building size={20} className="text-muted" />
                <span className="text-sm font-medium">무통장입금</span>
              </label>
            </div>

            {paymentMethod === "credit-card" && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-muted mb-1.5">
                    카드 번호
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">
                    유효기간
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">
                    CVC
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-xl p-6 sticky top-28">
            <h2 className="text-lg font-bold text-primary mb-4">
              주문 요약
            </h2>

            {/* Items */}
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex items-center gap-3"
                >
                  <div className="relative w-12 h-16 rounded overflow-hidden bg-white flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-primary truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[10px] text-muted">
                      {item.selectedColor} / {item.selectedSize.toUpperCase()}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-primary">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="border-border mb-4" />

            <div className="space-y-2 mb-6">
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
              <hr className="border-border" />
              <div className="flex justify-between">
                <span className="font-semibold text-primary">총 결제금액</span>
                <span className="font-bold text-lg text-primary">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className={`w-full py-3.5 rounded-lg font-semibold text-sm text-white ${
                isProcessing
                  ? "bg-gray-400 cursor-wait"
                  : "bg-primary hover:bg-primary-light"
              }`}
            >
              {isProcessing ? "결제 처리 중..." : `${formatPrice(finalTotal)} 결제하기`}
            </button>

            {!isAuthenticated && (
              <p className="mt-4 text-xs text-center text-muted">
                <Link href="/auth" className="text-accent hover:underline">
                  로그인
                </Link>
                하면 주문내역을 저장할 수 있습니다
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
