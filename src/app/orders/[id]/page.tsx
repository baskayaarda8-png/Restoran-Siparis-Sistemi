"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ClipboardCheck,
  Utensils,
  Bike,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  AlertCircle,
  ArrowLeft,
  Info,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Order, OrderStatus } from "@/types";
import { orderService } from "@/lib/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/shared/Button";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { toast } from "sonner";

const STATUS_STEPS: {
  status: OrderStatus;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    status: "Sipariş Alındı",
    title: "Sipariş Alındı",
    description: "Siparişiniz sisteme kaydedildi ve mutfağa iletildi.",
    icon: ClipboardCheck,
  },
  {
    status: "Hazırlanıyor",
    title: "Hazırlanıyor",
    description: "Usta şeflerimiz siparişinizi özenle hazırlıyor.",
    icon: Utensils,
  },
  {
    status: "Yola Çıktı",
    title: "Yola Çıktı",
    description: "Kuryemiz özel termal kutu ile adresinize doğru yola çıktı.",
    icon: Bike,
  },
  {
    status: "Teslim Edildi",
    title: "Teslim Edildi",
    description: "Siparişiniz başarıyla teslim edildi. Afiyet olsun!",
    icon: CheckCircle,
  },
];

export default function OrderTrackingPage({
  params,
}: {
  params: { id: string };
}) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const found = await orderService.getOrderById(params.id);
        setOrder(found);
      } catch (e) {
        console.error("Sipariş yükleme hatası:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.id]);

  const getCurrentStepIndex = (currentStatus?: OrderStatus) => {
    if (!currentStatus) return 0;
    return STATUS_STEPS.findIndex((s) => s.status === currentStatus);
  };

  const handleAdvanceStatus = async (nextStatus: OrderStatus) => {
    if (!order) return;
    const updated = await orderService.updateOrderStatus(order.id, nextStatus);
    if (updated) {
      setOrder({ ...updated });
      toast.success(`Sipariş durumu güncellendi: ${nextStatus}`);
    }
  };

  if (loading) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <LoadingState message="Sipariş takip detayları yükleniyor..." />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <EmptyState
          icon={AlertCircle}
          title="Sipariş Bulunamadı"
          description={`"${params.id}" kodlu sipariş sistemde kayıtlı değil. Lütfen sipariş kodunuzu kontrol ediniz.`}
          actionText="Menüye Dön"
          actionHref="/menu"
        />
      </div>
    );
  }

  const currentStep = getCurrentStepIndex(order.status);

  return (
    <div className="py-10 sm:py-16 bg-brandBg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-orange-200/50">
          <div>
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
              <Bike className="w-4 h-4" />
              <span>Canlı Takip Paneli</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Sipariş Takibi
            </h1>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 hover:text-primary transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Menüye Git</span>
          </Link>
        </div>

        {/* Demo Disclaimer Banner */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Frontend Gösterim Bildirimi:</strong> Bu sayfa okul projesi kapsamında geliştirilmiş bir kullanıcı arayüzü simülasyonudur. Canlı kurye GPS veya gerçek restoran sipariş takip altyapısına bağlı değildir. Aşağıdaki adımları test amaçlı manuel olarak ilerletebilirsiniz.
          </p>
        </div>

        {/* Order Status Timeline Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 shadow-card space-y-8">
          {/* Top metadata info */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-100">
            <div>
              <span className="text-xs text-neutral-400 font-semibold">Sipariş No</span>
              <p className="text-xl font-mono font-black text-neutral-900">{order.id}</p>
            </div>
            <div>
              <span className="text-xs text-neutral-400 font-semibold">Sipariş Tarihi</span>
              <p className="text-sm font-bold text-neutral-800">{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <span className="text-xs text-neutral-400 font-semibold">Tahmini Teslimat</span>
              <p className="text-sm font-bold text-primary flex items-center gap-1 mt-0.5">
                <Clock className="w-4 h-4" />
                <span>{order.estimatedDeliveryTime}</span>
              </p>
            </div>
            <div>
              <span className="text-xs text-neutral-400 font-semibold">Mevcut Durum</span>
              <p className="text-sm font-extrabold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mt-0.5 border border-emerald-200">
                {order.status}
              </p>
            </div>
          </div>

          {/* Timeline Visual Steps */}
          <div className="relative">
            {/* Timeline Bar (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-10 right-10 -translate-y-7 h-1.5 bg-neutral-100 -z-0">
              <div
                className="h-full bg-primary transition-all duration-500 rounded-full"
                style={{
                  width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            {/* Steps Container */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 relative z-10">
              {STATUS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isPassed = idx <= currentStep;
                const isCurrent = idx === currentStep;

                return (
                  <div
                    key={step.status}
                    className="flex md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3"
                  >
                    {/* Circle icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-md shrink-0 ${
                        isCurrent
                          ? "bg-primary text-white scale-110 shadow-primary/30 ring-4 ring-orange-100"
                          : isPassed
                          ? "bg-neutral-900 text-white shadow-neutral-900/20"
                          : "bg-neutral-100 text-neutral-400 border border-neutral-200"
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    {/* Step description */}
                    <div>
                      <h4
                        className={`text-sm font-bold ${
                          isPassed ? "text-neutral-900" : "text-neutral-400"
                        }`}
                      >
                        {step.title}
                      </h4>
                      <p className="text-xs text-neutral-500 mt-0.5 leading-snug">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status Simulation Controls (Allows user to test all 4 states!) */}
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Simülasyon Kontrolü (Durumu manuel olarak test edin):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {STATUS_STEPS.map((step) => (
                <button
                  key={step.status}
                  onClick={() => handleAdvanceStatus(step.status)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    order.status === step.status
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200"
                  }`}
                >
                  {step.status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2 Column Details: Items & Delivery Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ordered Products List */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-4">
            <h3 className="text-base font-black text-neutral-900 border-b border-neutral-100 pb-3">
              Sipariş Edilen Ürünler ({order.items.length})
            </h3>
            <div className="divide-y divide-neutral-100 max-h-[260px] overflow-y-auto pr-1">
              {order.items.map((item, idx) => {
                const itemPrice = item.unitPrice || item.product.price;
                return (
                  <div
                    key={`${item.product.id}_${idx}`}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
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
                      </div>
                    </div>
                    <span className="font-bold text-neutral-900 text-xs sm:text-sm shrink-0">
                      {formatCurrency(itemPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="pt-2 border-t border-neutral-100 flex justify-between items-baseline">
              <span className="text-sm font-bold text-neutral-700">Toplam Tutar:</span>
              <span className="text-xl font-black text-primary">
                {formatCurrency(order.total)}
              </span>
            </div>
          </div>

          {/* Delivery & Customer Info */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-4">
            <h3 className="text-base font-black text-neutral-900 border-b border-neutral-100 pb-3">
              Teslimat Bilgileri
            </h3>
            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">
                  Müşteri Adı
                </span>
                <p className="text-sm font-bold text-neutral-900">
                  {order.customer.fullName}
                </p>
              </div>

              <div>
                <span className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">
                  Telefon
                </span>
                <p className="text-neutral-800 font-semibold flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>{order.customer.phone}</span>
                </p>
              </div>

              <div>
                <span className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">
                  Adres
                </span>
                <p className="text-neutral-800 font-medium flex items-start gap-1.5 leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{order.customer.deliveryAddress}</span>
                </p>
              </div>

              {order.customer.orderNotes && (
                <div>
                  <span className="text-neutral-400 font-bold uppercase tracking-wider block mb-1">
                    Sipariş Notu
                  </span>
                  <p className="text-neutral-700 italic bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
                    "{order.customer.orderNotes}"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
