"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Tag, ShieldCheck, Truck, Trash2, Clock } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatCurrency } from "@/lib/utils";
import { RESTAURANT_INFO } from "@/data/mock-data";
import { Button } from "@/components/shared/Button";
import { toast } from "sonner";

export function CartSummary() {
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const clearCart = useCartStore((state) => state.clearCart);

  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountLabel, setDiscountLabel] = useState<string>("");

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();

  // Free delivery threshold calculations
  const remainingForFreeDelivery = Math.max(
    0,
    RESTAURANT_INFO.freeDeliveryThreshold - subtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / RESTAURANT_INFO.freeDeliveryThreshold) * 100)
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();

    if (cleanCode === "AFIYETLE25" || cleanCode === "BVC25" || cleanCode === "GUSTO25") {
      const discount = Math.round(subtotal * 0.25);
      setAppliedDiscount(discount);
      setDiscountLabel("%25 Afiyetle Özel İndirimi");
      toast.success("AFIYETLE25 kuponu başarıyla uygulandı!", {
        description: `${formatCurrency(discount)} indirim kazandınız.`,
      });
    } else if (cleanCode === "BAGLICA" || cleanCode === "BEDAVATESLIM") {
      setAppliedDiscount(deliveryFee);
      setDiscountLabel("Bağlıca Ücretsiz Kurye Kampanyası");
      toast.success("Ücretsiz Bağlıca kurye kuponu uygulandı!");
    } else if (cleanCode) {
      toast.error("Geçersiz kupon kodu!", {
        description: "Lütfen 'AFIYETLE25' veya 'BAGLICA' kodunu deneyin.",
      });
    }
  };

  const finalTotal = Math.max(0, subtotal + deliveryFee - appliedDiscount);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-6">
      <h3 className="text-xl font-black text-neutral-900 border-b border-neutral-100 pb-4">
        Sipariş Özeti
      </h3>

      {/* Free delivery progress banner */}
      <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-100 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-neutral-800">
          <span className="flex items-center gap-1.5 text-primary">
            <Truck className="w-4 h-4" />
            {remainingForFreeDelivery === 0
              ? "Tebrikler! Teslimatınız Ücretsiz 🎉"
              : `Ücretsiz teslimata ${formatCurrency(remainingForFreeDelivery)} kaldı`}
          </span>
          <span>%{progressPercent}</span>
        </div>
        <div className="w-full bg-orange-200/60 h-2 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="space-y-3 text-sm text-neutral-600">
        <div className="flex justify-between">
          <span>Ara Toplam</span>
          <span className="font-bold text-neutral-900">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1">
            <span>Teslimat Ücreti</span>
            {subtotal >= RESTAURANT_INFO.freeDeliveryThreshold && (
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                ÜCRETSİZ
              </span>
            )}
          </span>
          <span className="font-bold text-neutral-900">
            {deliveryFee === 0 ? "0 ₺" : formatCurrency(deliveryFee)}
          </span>
        </div>

        {appliedDiscount > 0 && (
          <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50/70 p-2 rounded-xl">
            <span>{discountLabel}</span>
            <span>-{formatCurrency(appliedDiscount)}</span>
          </div>
        )}

        <div className="border-t border-neutral-100 pt-3 flex justify-between items-baseline">
          <div>
            <span className="text-base font-black text-neutral-900">Toplam Tutar</span>
            <p className="text-[11px] text-neutral-400">KDV Dahildir</p>
          </div>
          <span className="text-2xl font-black text-primary">
            {formatCurrency(finalTotal)}
          </span>
        </div>
      </div>

      {/* Coupon Code Form */}
      <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-1">
        <div className="relative flex-1">
          <Tag className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="İndirim Kodu (AFIYETLE25 / BAGLICA)"
            className="w-full pl-9 pr-3 py-2.5 text-xs bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2.5 bg-neutral-900 text-white rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors"
        >
          Uygula
        </button>
      </form>

      {/* Estimated Delivery Time info */}
      <div className="flex items-center gap-2 text-xs text-neutral-500 bg-neutral-50 p-3 rounded-2xl">
        <Clock className="w-4 h-4 text-primary shrink-0" />
        <span>Tahmini Teslimat Süresi: <strong>30-45 Dakika</strong></span>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <Link href="/checkout" className="block w-full">
          <Button size="lg" className="w-full gap-2 shadow-xl shadow-primary/25">
            <span>Siparişi Tamamla</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>

        <div className="flex items-center justify-between pt-1">
          <Link
            href="/menu"
            className="text-xs font-bold text-neutral-600 hover:text-primary transition-colors underline"
          >
            Alışverişe Devam Et
          </Link>

          <button
            onClick={() => {
              if (confirm("Sepetinizdeki tüm ürünleri silmek istediğinize emin misiniz?")) {
                clearCart();
                toast.info("Sepetiniz temizlendi.");
              }
            }}
            className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Sepeti Boşalt</span>
          </button>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="pt-2 border-t border-neutral-100 flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Güvenli & Temassız Teslimat Garantisi</span>
      </div>
    </div>
  );
}
