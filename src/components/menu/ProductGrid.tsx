"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { EmptyState } from "@/components/shared/EmptyState";
import { UtensilsCrossed, ChevronDown, Sparkles } from "lucide-react";

interface ProductGridProps {
  products: Product[];
  onResetFilter?: () => void;
}

const INITIAL_BATCH = 24;
const LOAD_MORE_STEP = 24;

export function ProductGrid({ products, onResetFilter }: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);

  // Reset pagination when the filtered list changes
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [products]);

  if (products.length === 0) {
    return (
      <EmptyState
        icon={UtensilsCrossed}
        title="Aradığınız lezzet bulunamadı"
        description="Farklı bir arama terimi deneyebilir veya kategorileri sıfırlayabilirsiniz."
        actionText="Tüm Menüyü Göster"
        onAction={onResetFilter}
      />
    );
  }

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            onOpenDetails={(p) => setSelectedProduct(p)}
          />
        ))}
      </div>

      {/* Progressive Load More to keep rendering and memory ultra-fast */}
      {hasMore && (
        <div className="flex flex-col items-center justify-center pt-6 pb-2 gap-3">
          <button
            onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
            className="group flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-white border border-neutral-200 text-neutral-800 font-bold hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer text-sm"
          >
            <Sparkles className="w-4 h-4 text-orange-500 group-hover:rotate-12 transition-transform" />
            <span>Daha Fazla Lezzet Göster (+{Math.min(LOAD_MORE_STEP, products.length - visibleCount)})</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
          <span className="text-xs font-medium text-neutral-500">
            Toplam {products.length} lezzetten {visibleProducts.length} tanesi gösteriliyor
          </span>
        </div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
