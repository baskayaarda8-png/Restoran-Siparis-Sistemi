"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES } from "@/data/mock-data";
import { CategoryFilter } from "@/components/menu/CategoryFilter";
import { SearchBar } from "@/components/menu/SearchBar";
import { ProductGrid } from "@/components/menu/ProductGrid";
import { LoadingState } from "@/components/shared/LoadingState";
import { Sparkles, Filter } from "lucide-react";

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const tags = ["all", "Popüler", "Şefin Seçimi", "Vejetaryen", "Acılı"];

  // Filter products based on category, search query, and tags
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      const matchesCategory =
        selectedCategory === "all" || product.categoryId === selectedCategory;

      // Search match
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.ingredients?.some((ing) => ing.toLowerCase().includes(query));

      // Tag match
      const matchesTag =
        selectedTag === "all" ||
        (product.tags && product.tags.includes(selectedTag as any));

      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, selectedTag]);

  const activeCategoryName = useMemo(() => {
    if (selectedCategory === "all") return "Tüm Lezzetler";
    const cat = CATEGORIES.find((c) => c.id === selectedCategory);
    return cat ? cat.name : "Menü";
  }, [selectedCategory]);

  const handleReset = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSelectedTag("all");
  };

  return (
    <div className="py-10 sm:py-14 bg-brandBg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Afiyetle Bağlıca Gurme Seçkiler</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-neutral-950 tracking-tight">
            Afiyetle Fine Dining & Sushi Menüsü
          </h1>
          <p className="text-sm sm:text-base text-neutral-600">
            Taze sushi roll'larından kömür ateşinde dinlendirilmiş etlere, taş fırın lezzetlerinden lüks tatlılara kadar Ankara Bağlıca'da sofranıza geliyor.
          </p>
        </div>

        {/* Filter Bar Controls */}
        <div className="space-y-5 bg-white p-6 sm:p-8 rounded-[32px] border border-neutral-100 shadow-card">
          {/* Search bar */}
          <SearchBar
            value={searchQuery}
            onChange={(val) => setSearchQuery(val)}
          />

          {/* Category Filter Carousel / Pills with generous spacing */}
          <div className="pt-1">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={(id) => setSelectedCategory(id)}
            />
          </div>

          {/* Quick Dietary / Special Tags */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-neutral-100 text-xs">
            <span className="font-bold text-neutral-500 flex items-center gap-1.5 mr-2">
              <Filter className="w-3.5 h-3.5 text-orange-500" /> Filtrele:
            </span>
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-neutral-950 text-white shadow-xs"
                    : "bg-neutral-100 text-neutral-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {tag === "all" ? "Tüm Etiketler" : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results summary bar */}
        <div className="flex items-center justify-between text-sm text-neutral-600 px-1">
          <div className="font-semibold">
            <span className="text-neutral-900 font-bold">{activeCategoryName}</span>
            <span className="text-neutral-400 mx-2">•</span>
            <span>{filteredProducts.length} lezzet listeleniyor</span>
          </div>
          {(selectedCategory !== "all" || searchQuery || selectedTag !== "all") && (
            <button
              onClick={handleReset}
              className="text-xs font-bold text-primary hover:underline"
            >
              Filtreleri Temizle
            </button>
          )}
        </div>

        {/* Product Grid */}
        <ProductGrid
          products={filteredProducts}
          onResetFilter={handleReset}
        />
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<LoadingState message="Menü yükleniyor..." />}>
      <MenuContent />
    </Suspense>
  );
}
