"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Star, Clock, Check, Eye } from "lucide-react";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { Badge } from "@/components/shared/Badge";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  onOpenDetails?: (product: Product) => void;
  priority?: boolean;
}

export function ProductCard({ product, onOpenDetails, priority = false }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [justAdded, setJustAdded] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.isAvailable) return;

    addItem(product, 1);
    setJustAdded(true);
    toast.success(`${product.name} sepete eklendi!`, {
      description: "Siparişinizi sepetinizden inceleyebilirsiniz.",
      duration: 2500,
    });

    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  return (
    <div
      onClick={() => onOpenDetails && onOpenDetails(product)}
      className="group relative flex flex-col bg-white rounded-[28px] border border-neutral-100 overflow-hidden shadow-card hover:shadow-cardHover transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
    >
      {/* Image container with skeleton shimmer */}
      <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
        {isImageLoading && (
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 animate-pulse z-0" />
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading={priority ? undefined : "lazy"}
          decoding="async"
          onLoad={() => setIsImageLoading(false)}
          className={`object-cover object-center group-hover:scale-108 transition-all duration-500 ${
            isImageLoading ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        />

        {/* Tags badge container */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {product.tags?.slice(0, 2).map((tag) => {
            let variant: "primary" | "warning" | "danger" | "success" | "secondary" = "primary";
            if (tag === "Acılı") variant = "danger";
            if (tag === "Vejetaryen") variant = "success";
            if (tag === "Şefin Seçimi") variant = "primary";
            if (tag === "Popüler") variant = "warning";
            return (
              <Badge key={tag} variant={variant} size="sm" className="shadow-xs backdrop-blur-md bg-white/95 text-neutral-800 border-neutral-200">
                {tag}
              </Badge>
            );
          })}
        </div>

        {/* Preparation time badge */}
        <div className="absolute bottom-3 left-3 bg-neutral-950/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/10">
          <Clock className="w-3 h-3 text-amber-400" />
          <span>{product.preparationTime}</span>
        </div>

        {/* Quick detail eye icon on hover */}
        <div className="absolute inset-0 bg-neutral-950/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="p-3 bg-white/95 backdrop-blur rounded-full text-neutral-900 shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
            <Eye className="w-5 h-5 text-orange-600" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Rating and review count */}
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1.5 font-bold text-neutral-900">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-neutral-400 font-normal">({product.reviewCount})</span>
          </div>
          {product.calories && (
            <span className="text-neutral-400 text-[11px] font-medium">{product.calories} kcal</span>
          )}
        </div>

        {/* Product title */}
        <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-orange-600 transition-colors line-clamp-1 mb-1.5">
          {product.name}
        </h3>

        {/* Product description */}
        <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Price and Add button */}
        <div className="flex items-center justify-between pt-3 border-t border-neutral-100 mt-auto">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-neutral-950">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-neutral-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            {!product.isAvailable && (
              <span className="text-[10px] text-red-600 font-semibold">Tükendi</span>
            )}
          </div>

          {/* Premium Gorgeous Action Button */}
          <button
            onClick={handleQuickAdd}
            disabled={!product.isAvailable}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
              justAdded
                ? "bg-emerald-600 text-white scale-110 shadow-lg shadow-emerald-600/30"
                : !product.isAvailable
                ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                : "bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 hover:scale-108 active:scale-95 border border-orange-400/30"
            }`}
            aria-label={`${product.name} sepete ekle`}
          >
            {justAdded ? <Check className="w-5 h-5 stroke-[3]" /> : <Plus className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>
    </div>
  );
}
