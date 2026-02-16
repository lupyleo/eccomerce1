import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left banner */}
        <div className="relative bg-primary rounded-2xl overflow-hidden p-8 sm:p-12 flex flex-col justify-center min-h-[280px]">
          <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
            기간 한정
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            겨울 세일
          </h3>
          <p className="text-gray-300 text-sm mb-6 max-w-xs">
            엄선된 아우터와 니트웨어 최대 40% 할인. 재고 소진 시 종료됩니다.
          </p>
          <Link
            href="/products?category=outerwear"
            className="inline-block w-fit px-6 py-2.5 bg-accent text-primary text-sm font-semibold rounded-full hover:bg-accent-light"
          >
            세일 상품 보기
          </Link>
        </div>

        {/* Right banner */}
        <div className="relative bg-surface-dark rounded-2xl overflow-hidden p-8 sm:p-12 flex flex-col justify-center min-h-[280px]">
          <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
            멤버십
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-3">
            STYLEHAUS 회원가입
          </h3>
          <p className="text-muted text-sm mb-6 max-w-xs">
            회원가입하고 독점 혜택, 선발매 소식, 첫 주문 10% 할인 쿠폰을 받으세요.
          </p>
          <Link
            href="/auth"
            className="inline-block w-fit px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-light"
          >
            지금 가입하기
          </Link>
        </div>
      </div>
    </section>
  );
}
