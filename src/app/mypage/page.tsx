"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  Package,
  Settings,
  LogOut,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { useAuthStore } from "@/lib/store";
import {
  formatPrice,
  formatDate,
  getStatusLabel,
  getStatusColor,
} from "@/lib/utils";

type Tab = "orders" | "profile";

export default function MyPage() {
  const router = useRouter();
  const { isAuthenticated, user, orders, logout, updateProfile } =
    useAuthStore();
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editPhone, setEditPhone] = useState(user?.phone || "");

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <User size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-2">
          로그인이 필요합니다
        </h1>
        <p className="text-muted mb-8">
          마이페이지를 보려면 로그인해 주세요.
        </p>
        <Link
          href="/auth"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
        >
          로그인
        </Link>
      </div>
    );
  }

  const handleSaveProfile = () => {
    updateProfile({ name: editName, phone: editPhone });
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-8">
        마이페이지
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-surface rounded-xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-primary">{user.name}</p>
                <p className="text-xs text-muted">{user.email}</p>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                activeTab === "orders"
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-surface"
              }`}
            >
              <Package size={18} />
              주문 내역
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                activeTab === "profile"
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-surface"
              }`}
            >
              <Settings size={18} />
              회원 정보 관리
            </button>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-muted hover:bg-surface"
            >
              <LogOut size={18} />
              로그아웃
            </button>
          </nav>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "orders" && (
            <div>
              <h2 className="text-lg font-bold text-primary mb-4">
                주문 내역
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-16 bg-surface rounded-xl">
                  <Package size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-muted mb-4">아직 주문 내역이 없습니다</p>
                  <Link
                    href="/products"
                    className="text-accent hover:underline text-sm font-medium"
                  >
                    쇼핑하러 가기
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-border rounded-xl p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div>
                          <p className="text-sm font-bold text-primary">
                            {order.id}
                          </p>
                          <p className="text-xs text-muted">
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="relative w-14 h-18 rounded overflow-hidden bg-surface flex-shrink-0">
                              <Image
                                src={item.productImage}
                                alt={item.productName}
                                fill
                                className="object-cover"
                                sizes="56px"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-primary truncate">
                                {item.productName}
                              </p>
                              <p className="text-xs text-muted">
                                {item.color} / {item.size} x {item.quantity}
                              </p>
                            </div>
                            <span className="text-sm font-bold text-primary">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <hr className="my-4 border-border" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted">
                          {order.paymentMethod}
                        </span>
                        <div className="text-right">
                          <span className="text-xs text-muted">합계: </span>
                          <span className="font-bold text-primary">
                            {formatPrice(order.totalAmount)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "profile" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-primary">
                  회원 정보 관리
                </h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-sm text-accent hover:underline font-medium"
                  >
                    수정하기
                  </button>
                )}
              </div>

              <div className="bg-white border border-border rounded-xl p-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        이름
                      </label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        전화번호
                      </label>
                      <input
                        type="tel"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveProfile}
                        className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-light"
                      >
                        저장하기
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-surface"
                      >
                        취소
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 py-2">
                      <User size={18} className="text-muted" />
                      <div>
                        <p className="text-xs text-muted">이름</p>
                        <p className="text-sm font-medium text-primary">
                          {user.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 py-2">
                      <Mail size={18} className="text-muted" />
                      <div>
                        <p className="text-xs text-muted">이메일</p>
                        <p className="text-sm font-medium text-primary">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    {user.phone && (
                      <div className="flex items-center gap-3 py-2">
                        <Phone size={18} className="text-muted" />
                        <div>
                          <p className="text-xs text-muted">전화번호</p>
                          <p className="text-sm font-medium text-primary">
                            {user.phone}
                          </p>
                        </div>
                      </div>
                    )}
                    {user.address && (
                      <div className="flex items-center gap-3 py-2">
                        <MapPin size={18} className="text-muted" />
                        <div>
                          <p className="text-xs text-muted">주소</p>
                          <p className="text-sm font-medium text-primary">
                            {user.address.city} {user.address.district}{" "}
                            {user.address.street} {user.address.detail}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="pt-2">
                      <p className="text-xs text-muted">
                        가입일: {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
