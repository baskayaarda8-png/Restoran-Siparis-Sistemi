"use client";

import React from "react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/lib/useMounted";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { LoadingState } from "@/components/shared/LoadingState";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const mounted = useMounted();
  const items = useCartStore((state) => state.items);
  const totalItemsCount = useCartStore((state) => state.getTotalItemsCount());

  if (!mounted) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <LoadingState message="Sepetiniz yükleniyor..." />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-12 sm:py-20 bg-brandBg min-h-screen">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 bg-brandBg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-orange-200/50">
          <div>
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
              <ShoppingBag className="w-4 h-4" />
              <span>Siparişiniz</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Alışveriş Sepeti ({totalItemsCount} Ürün)
            </h1>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 hover:text-primary transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menüye Dönüp Ürün Ekle</span>
          </Link>
        </div>

        {/* 2 Column Layout: Items on Left, Summary on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item, index) => (
              <CartItem key={`${item.product.id}_${index}`} item={item} index={index} />
            ))}
          </div>

          {/* Cart Order Summary Sidebar */}
          <div className="lg:col-span-4 sticky top-24">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
