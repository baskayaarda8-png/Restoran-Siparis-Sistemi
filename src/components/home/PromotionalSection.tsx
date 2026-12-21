import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Tag } from "lucide-react";
import { SPECIAL_OFFERS } from "@/data/mock-data";

export function PromotionalSection() {
  return (
    <section id="firsatlar" className="py-16 sm:py-20 bg-white border-y border-orange-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ayrıcalıklı Kampanyalar</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            Afiyetle Gurme Seçkileri & Fırsatlar
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2">
            Bağlıca'daki lüks fine dining ve sushi lezzetlerimizi avantajlı menülerle deneyimleyin.
          </p>
        </div>

        {/* Promo Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="relative overflow-hidden rounded-[32px] bg-neutral-950 text-white p-8 sm:p-10 flex flex-col justify-between shadow-2xl min-h-[350px] group border border-neutral-800"
            >
              {/* Background Food Photography */}
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-35 group-hover:scale-105 group-hover:opacity-45 transition-all duration-700"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/80 to-transparent" />

              {/* Top Pill / Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-extrabold shadow-md">
                  {offer.badge}
                </span>
                <span className="text-xl sm:text-2xl font-black text-amber-400">
                  {offer.discountText}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-3 my-6 max-w-md">
                <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
                  {offer.subtitle}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {offer.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {offer.description}
                </p>
              </div>

              {/* Action and Promo Code */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs font-mono font-bold text-white tracking-wider">
                    KOD: {offer.code}
                  </span>
                </div>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-neutral-900 font-bold text-xs hover:bg-orange-50 hover:text-orange-600 transition-all shadow-md"
                >
                  <span>Siparişe Başla</span>
                  <ArrowRight className="w-4 h-4 text-orange-600" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
