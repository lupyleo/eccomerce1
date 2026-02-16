"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/lib/store";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { login, signup } = useAuthStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const success = login(email, password);
      if (success) {
        router.push("/");
      } else {
        setError("이메일 또는 비밀번호가 올바르지 않습니다");
      }
    } else {
      if (!name.trim()) {
        setError("이름을 입력해 주세요");
        return;
      }
      const success = signup(name, email, password);
      if (success) {
        router.push("/");
      } else {
        setError("회원가입에 실패했습니다. 다시 시도해 주세요.");
      }
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary tracking-widest">
            STYLEHAUS
          </h1>
          <p className="text-muted mt-2 text-sm">
            {isLogin
              ? "다시 오신 것을 환영합니다. 계정에 로그인하세요."
              : "회원가입하고 쇼핑을 시작하세요."}
          </p>
        </div>

        <div className="bg-white border border-border rounded-2xl p-8">
          {/* Tabs */}
          <div className="flex mb-6 border-b border-border">
            <button
              onClick={() => {
                setIsLogin(true);
                setError("");
              }}
              className={`flex-1 pb-3 text-sm font-medium ${
                isLogin
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted hover:text-primary"
              }`}
            >
              로그인
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setError("");
              }}
              className={`flex-1 pb-3 text-sm font-medium ${
                !isLogin
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted hover:text-primary"
              }`}
            >
              회원가입
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name (signup only) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  이름
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="김서연"
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                이메일
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@stylehaus.com"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                비밀번호
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="w-full pl-10 pr-10 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary-light"
            >
              {isLogin ? "로그인" : "회원가입"}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-3 bg-surface rounded-lg">
            <p className="text-xs text-muted text-center">
              체험 계정: <strong>demo@stylehaus.com</strong> / 아무 비밀번호
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
