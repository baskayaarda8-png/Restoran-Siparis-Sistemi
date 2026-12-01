"use client";

import React from "react";
import { Banknote, CreditCard, ShieldAlert } from "lucide-react";
import { PaymentMethod } from "@/types";
import { cn } from "@/lib/utils";

interface PaymentSelectorProps {
  selected: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  error?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  onCardChange?: (field: string, value: string) => void;
}

export function PaymentSelector({
  selected,
  onChange,
  error,
  cardNumber = "",
  cardExpiry = "",
  cardCvv = "",
  onCardChange,
}: PaymentSelectorProps) {
  const options = [
    {
      id: "card_on_delivery" as PaymentMethod,
      title: "Kapıda Kredi / Banka Kartı",
      description: "Sipariş tesliminde mobil POS cihazı ile temassız veya şifreli ödeme.",
      icon: CreditCard,
    },
    {
      id: "cash_on_delivery" as PaymentMethod,
      title: "Kapıda Nakit Ödeme",
      description: "Siparişiniz kapınıza ulaştığında nakit olarak ödeyin.",
      icon: Banknote,
    },
    {
      id: "credit_card_online" as PaymentMethod,
      title: "Online Kredi Kartı",
      description: "Hızlı ve güvenli simülasyon ödemesi (Gerçek çekim yapılmaz).",
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((option) => {
          const isCurrent = selected === option.id;
          const Icon = option.icon;

          return (
            <div
              key={option.id}
              onClick={() => onChange(option.id)}
              className={cn(
                "p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2 select-none",
                isCurrent
                  ? "border-primary bg-orange-50/60 shadow-sm"
                  : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/50"
              )}
            >
              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center",
                    isCurrent
                      ? "bg-primary text-white"
                      : "bg-neutral-100 text-neutral-600"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div
                  className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                    isCurrent ? "border-primary" : "border-neutral-300"
                  )}
                >
                  {isCurrent && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-neutral-900">{option.title}</h4>
                <p className="text-[11px] text-neutral-500 mt-1 leading-snug">
                  {option.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {error && <p className="text-xs text-red-500 font-semibold">{error}</p>}

      {/* Online simulated card form fields if selected */}
      {selected === "credit_card_online" && (
        <div className="p-5 rounded-2xl bg-neutral-900 text-white space-y-4 animate-slide-up shadow-lg">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Online Ödeme Simülatörü
            </span>
            <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Demo Ortamı (Gerçek kart girmeyiniz)</span>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                Kart Numarası
              </label>
              <input
                type="text"
                placeholder="5555 4444 3333 2222"
                maxLength={19}
                value={cardNumber}
                onChange={(e) => onCardChange?.("cardNumber", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-800 border border-neutral-700 text-sm text-white focus:outline-none focus:border-primary placeholder:text-neutral-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                  Son Kullanma (AA/YY)
                </label>
                <input
                  type="text"
                  placeholder="12/28"
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => onCardChange?.("cardExpiry", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-800 border border-neutral-700 text-sm text-white focus:outline-none focus:border-primary placeholder:text-neutral-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                  CVV / Güvenlik Kodu
                </label>
                <input
                  type="password"
                  placeholder="•••"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => onCardChange?.("cardCvv", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-800 border border-neutral-700 text-sm text-white focus:outline-none focus:border-primary placeholder:text-neutral-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
