"use client";

import React, { useMemo } from "react";
import { CATEGORIES, PRODUCTS } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import {
  UtensilsCrossed,
  Pizza,
  Flame,
  Beef,
  Salad,
  Cake,
  Coffee,
  Sparkles,
  Fish,
  Egg,
  Soup,
  Sandwich,
  Wine,
  GlassWater,
} from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  // Compute item counts for each category dynamically from PRODUCTS
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    PRODUCTS.forEach((product) => {
      counts[product.categoryId] = (counts[product.categoryId] || 0) + 1;
    });
    return counts;
  }, []);

  const totalProductsCount = PRODUCTS.length;

  const getIcon = (id: string) => {
    switch (id) {
      case "kahvalti":
        return <Egg className="w-4 h-4 shrink-0" />;
      case "ara-sicaklar":
        return <Sparkles className="w-4 h-4 shrink-0" />;
      case "burgerler":
        return <UtensilsCrossed className="w-4 h-4 shrink-0" />;
      case "pizzalar":
        return <Pizza className="w-4 h-4 shrink-0" />;
      case "makarnalar":
        return <Soup className="w-4 h-4 shrink-0" />;
      case "kebaplar":
        return <Flame className="w-4 h-4 shrink-0" />;
      case "durumler":
        return <Sandwich className="w-4 h-4 shrink-0" />;
      case "ana-yemekler":
        return <Beef className="w-4 h-4 shrink-0" />;
      case "sushi-asya":
        return <Fish className="w-4 h-4 shrink-0" />;
      case "salatalar":
        return <Salad className="w-4 h-4 shrink-0" />;
      case "tatlilar":
        return <Cake className="w-4 h-4 shrink-0" />;
      case "icecekler":
        return <GlassWater className="w-4 h-4 shrink-0" />;
      case "kokteyller":
        return <Wine className="w-4 h-4 shrink-0" />;
      case "kahveler":
        return <Coffee className="w-4 h-4 shrink-0" />;
      default:
        return <Sparkles className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <div className="w-full overflow-x-auto py-2 scrollbar-thin scrollbar-thumb-orange-200">
      <div className="flex items-center gap-3 sm:gap-3.5 min-w-max px-1">
        {/* All items pill */}
        <button
          onClick={() => onSelectCategory("all")}
          className={cn(
            "group flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-xs select-none whitespace-nowrap",
            selectedCategory === "all"
              ? "bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-102 ring-2 ring-orange-300/40"
              : "bg-white text-neutral-800 hover:bg-orange-50 hover:text-orange-600 border border-neutral-200/90 hover:border-orange-300"
          )}
        >
          <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
          <span>Tümü</span>
          <span
            className={cn(
              "px-2 py-0.5 rounded-full text-[11px] font-black leading-none ml-1",
              selectedCategory === "all"
                ? "bg-white/25 text-white"
                : "bg-neutral-100 text-neutral-600 group-hover:bg-orange-100 group-hover:text-orange-700"
            )}
          >
            {totalProductsCount} Çeşit
          </span>
        </button>

        {/* Categories */}
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={cn(
                "group flex items-center gap-2.5 px-4.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-xs select-none whitespace-nowrap",
                isActive
                  ? "bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-102 ring-2 ring-orange-300/40"
                  : "bg-white text-neutral-800 hover:bg-orange-50 hover:text-orange-600 border border-neutral-200/90 hover:border-orange-300"
              )}
            >
              <span className={cn("shrink-0", isActive ? "text-white" : "text-neutral-500 group-hover:text-orange-500")}>
                {getIcon(cat.id)}
              </span>
              <span>{cat.name}</span>
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-[11px] font-black leading-none ml-1 transition-colors",
                  isActive
                    ? "bg-white/25 text-white"
                    : "bg-neutral-100 text-neutral-600 group-hover:bg-orange-100 group-hover:text-orange-700"
                )}
              >
                {count} Çeşit
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
