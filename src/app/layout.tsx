import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "STYLEHAUS | 모던 패션 온라인 쇼핑몰",
  description:
    "엄선된 패션 컬렉션을 만나보세요. 프리미엄 품질의 의류, 신발, 액세서리를 합리적인 가격에 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
