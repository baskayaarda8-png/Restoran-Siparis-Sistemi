"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Clock, MapPin, Phone, ArrowRight, Home, Navigation, AlertCircle } from "lucide-react";
import { Order } from "@/types";
import { orderService } from "@/lib/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/shared/Button";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";

export default function OrderSuccessPage({
  params,
}: {
  params: { id: string };
}) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      try {
        const found = await orderService.getOrderById(params.id);
        setOrder(found);
      } catch (e) {
        console.error("Sipariş yüklenirken hata:", e);
      } finally {
        setLoading(false);
      }
    }
    loadOrder();
  }, [params.id]);

  if (loading) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <LoadingState message="Sipariş onay bilgisi hazırlanıyor..." />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <EmptyState
          icon={AlertCircle}
          title="Sipariş Bulunamadı"
          description={`"${params.id}" numaralı siparişe ulaşılamadı. Sipariş numaranızı kontrol ediniz.`}
          actionText="Ana Sayfaya Dön"
          actionHref="/"
        />
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-20 bg-brandBg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Celebration Header Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-neutral-100 shadow-xl text-center space-y-5 animate-scale-in">
          {/* Animated checkmark circle */}
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-200">
              Siparişiniz Başarıyla Alındı
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Teşekkürler, {order.customer.fullName}!
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 max-w-lg mx-auto">
              Siparişiniz mutfağımıza ulaştı ve şeflerimiz hazırlıklara başladı. Lezzet dolu anlar dileriz.
            </p>
          </div>

          {/* Quick Order Number & Time Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-orange-50/70 border border-orange-100 max-w-lg mx-auto text-left">
            <div>
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                Sipariş Numarası
              </span>
              <p className="text-xl font-mono font-black text-primary">
                {order.id}
              </p>
            </div>
            <div>
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                Tahmini Teslimat
              </span>
              <p className="text-base font-bold text-neutral-900 flex items-center gap-1.5 mt-0.5">
                <Clock className="w-4 h-4 text-primary" />
                <span>{order.estimatedDeliveryTime}</span>
              </p>
            </div>
          </div>

          {/* Action Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link href={`/orders/${order.id}`} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/25">
                <Navigation className="w-4 h-4" />
                <span>Siparişimi Canlı Takip Et</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Home className="w-4 h-4" />
                <span>Ana Sayfaya Dön</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 shadow-card space-y-6">
          <h3 className="text-xl font-black text-neutral-900 border-b border-neutral-100 pb-4">
            Sipariş Ayrıntıları
          </h3>

          {/* Items List */}
          <div className="divide-y divide-neutral-100">
            {order.items.map((item, idx) => {
              const itemPrice = item.unitPrice || item.product.price;
              return (
                <div
                  key={`${item.product.id}_${idx}`}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-neutral-100 shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-bold text-neutral-900 text-sm line-clamp-1">
                        {item.product.name}
                      </h5>
                      <p className="text-xs text-neutral-500">
                        {item.quantity} adet × {formatCurrency(itemPrice)}
                      </p>
                      {item.selectedCustomizations && item.selectedCustomizations.length > 0 && (
                        <p className="text-[11px] text-orange-600 font-semibold line-clamp-1">
                          + {item.selectedCustomizations.map((c) => c.optionName).join(", ")}
                        </p>
                      )}
                      {item.specialInstructions && (
                        <p className="text-[11px] text-neutral-500 italic">
                          Not: {item.specialInstructions}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="font-black text-neutral-900 text-sm shrink-0">
                    {formatCurrency(itemPrice * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-neutral-500 uppercase tracking-wider">
                Teslim Edilecek Adres
              </span>
              <p className="text-neutral-800 font-medium flex items-start gap-1.5 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <span>{order.customer.deliveryAddress}</span>
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-bold text-neutral-500 uppercase tracking-wider">
                İletişim & Ödeme
              </span>
              <p className="text-neutral-800 font-medium flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{order.customer.phone}</span>
              </p>
              <p className="text-neutral-600 mt-1">
                Ödeme Türü:{" "}
                <span className="font-bold text-neutral-900">
                  {order.paymentMethod === "cash_on_delivery"
                    ? "Kapıda Nakit"
                    : order.paymentMethod === "card_on_delivery"
                    ? "Kapıda Kredi Kartı"
                    : "Online Kredi Kartı"}
                </span>
              </p>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="border-t border-neutral-100 pt-4 space-y-2 text-sm text-neutral-600">
            <div className="flex justify-between">
              <span>Ara Toplam</span>
              <span className="font-bold text-neutral-900">
                {formatCurrency(order.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Teslimat</span>
              <span className="font-bold text-neutral-900">
                {order.deliveryFee === 0 ? "Ücretsiz" : formatCurrency(order.deliveryFee)}
              </span>
            </div>
            <div className="border-t border-neutral-100 pt-3 flex justify-between items-baseline">
              <span className="text-base font-black text-neutral-900">Toplam Tutar</span>
              <span className="text-2xl font-black text-primary">
                {formatCurrency(order.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
