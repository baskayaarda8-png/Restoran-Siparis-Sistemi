"use client";

import React from "react";
import Image from "next/image";
import { Trash2, Plus, Minus, MessageSquare, Sparkles } from "lucide-react";
import { CartItem as CartItemType } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

interface CartItemProps {
  item: CartItemType;
  index: number;
}

export function CartItem({ item, index }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const { product, quantity, specialInstructions, selectedCustomizations, unitPrice } = item;
  const effectiveUnitPrice = unitPrice || product.price;
  const itemTotal = effectiveUnitPrice * quantity;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 bg-white rounded-3xl border border-neutral-100 shadow-sm gap-4 transition-all hover:border-orange-200">
      {/* Product Image & Details */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-neutral-100 shrink-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        <div className="space-y-1.5 flex-1 min-w-0">
          <h4 className="text-base font-bold text-neutral-900 line-clamp-1">
            {product.name}
          </h4>
          
          <p className="text-xs text-neutral-500">
            Birim Fiyat:{" "}
            <span className="font-semibold text-neutral-800">
              {formatCurrency(effectiveUnitPrice)}
            </span>
          </p>

          {/* Selected Customizations (Ekstra et, ekstra sos vb.) */}
          {selectedCustomizations && selectedCustomizations.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {selectedCustomizations.map((c, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-lg border border-orange-200/80"
                >
                  <Sparkles className="w-3 h-3 text-orange-500" />
                  <span>{c.optionName} (+{formatCurrency(c.price)})</span>
                </span>
              ))}
            </div>
          )}

          {specialInstructions && (
            <div className="inline-flex items-center gap-1.5 text-xs text-neutral-600 bg-neutral-50 px-2 py-0.5 rounded-lg border border-neutral-200 mt-1">
              <MessageSquare className="w-3 h-3 text-neutral-400 shrink-0" />
              <span className="line-clamp-1 italic">Not: {specialInstructions}</span>
            </div>
          )}
        </div>
      </div>

      {/* Controls: Quantity, Total & Delete */}
      <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
        {/* Quantity Controls */}
        <div className="flex items-center gap-2 bg-neutral-100 p-1 rounded-2xl">
          <button
            onClick={() => updateQuantity(index, quantity - 1)}
            className="w-8 h-8 rounded-xl bg-white shadow-xs flex items-center justify-center text-neutral-700 hover:text-orange-600 transition-colors cursor-pointer"
            aria-label="Adedi Azalt"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-7 text-center font-bold text-sm text-neutral-900">
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(index, quantity + 1)}
            className="w-8 h-8 rounded-xl bg-white shadow-xs flex items-center justify-center text-neutral-700 hover:text-orange-600 transition-colors cursor-pointer"
            aria-label="Adedi Artır"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Total Price */}
        <div className="text-right min-w-[85px]">
          <span className="text-base sm:text-lg font-black text-neutral-950">
            {formatCurrency(itemTotal)}
          </span>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeItem(index)}
          className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
          aria-label="Ürünü Sepetten Sil"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
