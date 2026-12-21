"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { PRODUCTS } from "@/data/mock-data";
import { Product } from "@/types";
import { ProductCard } from "@/components/menu/ProductCard";
import { ProductDetailModal } from "@/components/menu/ProductDetailModal";

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Pick top 6 popular/chef-special products
  const featured = PRODUCTS.filter((p) => p.isPopular || p.isChefSpecial).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-brandBg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Flame className="w-3.5 h-3.5 fill-primary" />
              <span>Misafirlerimizin En Çok Tercih Ettikleri</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Öne Çıkan İmza Lezzetler
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-xl">
              Afiyetle mutfağının en çok sevilen ve şefimizin titizlikle hazırladığı popüler tatları.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-600 group self-start md:self-auto"
          >
            <span>Tüm Lezzetleri Gör ({PRODUCTS.length})</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetails={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>

        {/* Product Detail Modal */}
        <ProductDetailModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </section>
  );
}
