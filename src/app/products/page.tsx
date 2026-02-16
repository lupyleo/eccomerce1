"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Grid3X3, Grid2X2, ChevronDown } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { SortOption } from "@/types";

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");

  const [selectedCategory, setSelectedCategory] = useState(
    categoryParam || "all"
  );
  const [sortBy, setSortBy] = useState<SortOption>(
    (sortParam as SortOption) || "newest"
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory && selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category.slug === selectedCategory
      );
    }

    // Price filter
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    return filtered;
  }, [selectedCategory, sortBy, priceRange]);

  const currentCategory = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-primary">
          {currentCategory ? currentCategory.name : "전체 상품"}
        </h1>
        <p className="text-muted mt-1 text-sm">
          {currentCategory
            ? currentCategory.description
            : "전체 컬렉션을 둘러보세요"}
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm hover:bg-surface"
          >
            <SlidersHorizontal size={16} />
            필터
          </button>
          <span className="text-sm text-muted">
            {filteredProducts.length}개 상품
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none pl-3 pr-8 py-2 border border-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent/30 cursor-pointer"
            >
              <option value="newest">최신순</option>
              <option value="popular">인기순</option>
              <option value="rating">평점순</option>
              <option value="price-low">낮은 가격순</option>
              <option value="price-high">높은 가격순</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
          </div>

          {/* Grid Toggle */}
          <div className="hidden md:flex items-center border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setGridCols(3)}
              className={`p-2 ${gridCols === 3 ? "bg-surface" : "hover:bg-surface"}`}
              aria-label="3열 보기"
            >
              <Grid2X2 size={16} />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={`p-2 ${gridCols === 4 ? "bg-surface" : "hover:bg-surface"}`}
              aria-label="4열 보기"
            >
              <Grid3X3 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside
          className={`${
            showFilters ? "block" : "hidden"
          } lg:block w-full lg:w-56 flex-shrink-0`}
        >
          <div className="space-y-6">
            {/* Category Filter */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-3">
                카테고리
              </h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value="all"
                    checked={selectedCategory === "all"}
                    onChange={() => setSelectedCategory("all")}
                    className="accent-accent"
                  />
                  <span className="text-sm text-muted">전체 카테고리</span>
                </label>
                {categories.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={cat.slug}
                      checked={selectedCategory === cat.slug}
                      onChange={() => setSelectedCategory(cat.slug)}
                      className="accent-accent"
                    />
                    <span className="text-sm text-muted">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="text-sm font-semibold text-primary mb-3">
                가격대
              </h3>
              <div className="space-y-2">
                {[
                  { label: "전체 가격", range: [0, 500000] as [number, number] },
                  { label: "5만원 미만", range: [0, 50000] as [number, number] },
                  { label: "5만원 ~ 10만원", range: [50000, 100000] as [number, number] },
                  { label: "10만원 ~ 20만원", range: [100000, 200000] as [number, number] },
                  { label: "20만원 이상", range: [200000, 500000] as [number, number] },
                ].map((option) => (
                  <label
                    key={option.label}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={
                        priceRange[0] === option.range[0] &&
                        priceRange[1] === option.range[1]
                      }
                      onChange={() => setPriceRange(option.range)}
                      className="accent-accent"
                    />
                    <span className="text-sm text-muted">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted text-lg">상품이 없습니다</p>
              <p className="text-muted text-sm mt-2">
                필터 조건을 변경해 보세요
              </p>
            </div>
          ) : (
            <div
              className={`grid grid-cols-2 ${
                gridCols === 3
                  ? "md:grid-cols-2 lg:grid-cols-3"
                  : "md:grid-cols-3 lg:grid-cols-4"
              } gap-4 sm:gap-6`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">불러오는 중...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
