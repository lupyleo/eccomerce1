import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold tracking-widest mb-4">
              STYLEHAUS
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              현대인을 위한 엄선된 패션 컬렉션. 타임리스한 스타일, 프리미엄 소재,
              지속 가능한 패션을 추구합니다.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide mb-4">쇼핑</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products?category=outerwear"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  아우터
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=tops"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  상의
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=bottoms"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  하의
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=dresses"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  원피스
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=accessories"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  액세서리
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=shoes"
                  className="text-gray-400 text-sm hover:text-white"
                >
                  신발
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide mb-4">
              고객센터
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-400 text-sm">배송 및 반품 안내</span>
              </li>
              <li>
                <span className="text-gray-400 text-sm">사이즈 가이드</span>
              </li>
              <li>
                <span className="text-gray-400 text-sm">자주 묻는 질문</span>
              </li>
              <li>
                <span className="text-gray-400 text-sm">문의하기</span>
              </li>
              <li>
                <span className="text-gray-400 text-sm">주문 조회</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide mb-4">
              뉴스레터 구독
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              신상품 소식과 특별 할인 정보를 이메일로 받아보세요.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="이메일 주소"
                className="flex-1 px-4 py-2 bg-primary-light border border-gray-600 rounded-l-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
              />
              <button className="px-4 py-2 bg-accent text-primary font-semibold text-sm rounded-r-lg hover:bg-accent-light">
                구독
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; 2026 STYLEHAUS. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-gray-500 text-xs">개인정보처리방침</span>
            <span className="text-gray-500 text-xs">이용약관</span>
            <span className="text-gray-500 text-xs">쿠키 설정</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
