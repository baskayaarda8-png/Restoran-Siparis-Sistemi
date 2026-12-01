"use client";

import React from "react";
import Image from "next/image";
import { CartItem } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { RESTAURANT_INFO } from "@/data/mock-data";
import { ShieldCheck, Clock, MapPin } from "lucide-react";

interface CheckoutOrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function CheckoutOrderSummary({
  items,
  subtotal,
  deliveryFee,
  total,
}: CheckoutOrderSummaryProps) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-6">
      <h3 className="text-xl font-black text-neutral-900 border-b border-neutral-100 pb-4">
        Sipariş Özeti ({items.length} Çeşit Ürün)
      </h3>

      {/* Mini Product List */}
      <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
        {items.map((item, index) => {
          const itemPrice = item.unitPrice || item.product.price;
          return (
            <div
              key={`${item.product.id}_${index}`}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h5 className="font-bold text-neutral-900 text-xs sm:text-sm line-clamp-1">
                    {item.product.name}
                  </h5>
                  <p className="text-[11px] text-neutral-500">
                    {item.quantity} adet × {formatCurrency(itemPrice)}
                  </p>
                  {item.selectedCustomizations && item.selectedCustomizations.length > 0 && (
                    <p className="text-[10px] text-orange-600 font-semibold line-clamp-1">
                      + {item.selectedCustomizations.map((c) => c.optionName).join(", ")}
                    </p>
                  )}
                  {item.specialInstructions && (
                    <p className="text-[10px] text-neutral-500 line-clamp-1 italic">
                      Not: {item.specialInstructions}
                    </p>
                  )}
                </div>
              </div>

              <span className="font-bold text-neutral-900 shrink-0 text-xs sm:text-sm">
                {formatCurrency(itemPrice * item.quantity)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Pricing Breakdown */}
      <div className="border-t border-neutral-100 pt-4 space-y-2.5 text-sm text-neutral-600">
        <div className="flex justify-between">
          <span>Ara Toplam</span>
          <span className="font-bold text-neutral-900">
            {formatCurrency(subtotal)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span>Kurye / Teslimat</span>
          <span className="font-bold text-neutral-900">
            {deliveryFee === 0 ? "ÜCRETSİZ" : formatCurrency(deliveryFee)}
          </span>
        </div>
        <div className="border-t border-neutral-100 pt-3 flex justify-between items-baseline">
          <div>
            <span className="text-base font-black text-neutral-900">Genel Toplam</span>
            <p className="text-[10px] text-neutral-400">Tüm vergiler dahil</p>
          </div>
          <span className="text-2xl font-black text-primary">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Guarantee & Info */}
      <div className="pt-2 border-t border-neutral-100 space-y-2 text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary shrink-0" />
          <span>Teslimat: <strong>{RESTAURANT_INFO.deliveryTime}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>%100 Hijyenik ve sıcak teslim garantisi</span>
        </div>
      </div>
    </div>
  );
}
