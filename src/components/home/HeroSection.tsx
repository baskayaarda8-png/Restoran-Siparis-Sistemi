import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Clock, Flame, ShieldCheck, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/shared/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-orange-50/60 via-brandBg to-white">
      {/* Decorative luxury background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-amber-300/20 to-orange-400/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 border border-orange-200 shadow-sm text-xs font-bold text-neutral-800 animate-fade-in backdrop-blur-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-orange-600 font-extrabold">Afiyetle Fine Dining</span>
              <span className="text-neutral-300">|</span>
              <span className="flex items-center gap-1 text-neutral-600">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>Ankara Bağlıca</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-[1.12]">
              Taze Sushi, Zırh Kebap <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600">
                ve Lüks Lezzetler,
              </span>{" "}
              Bağlıca'da Sofranızda.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Afiyetle, Doğu'nun köklü ateş kültürünü Uzak Doğu'nun taze sushi zarafeti ve Akdeniz'in taş fırın tatlarıyla buluşturuyor. Özel kurye araçlarımızla sıcak ve taze olarak kapınızda.
            </p>

            {/* Call to Actions with modern buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="/menu" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto text-base group shadow-xl shadow-orange-500/25">
                  <span>Hemen Sipariş Ver</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 text-amber-200" />
                </Button>
              </Link>
              <Link href="/menu?category=sushi-asya" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-base bg-white/90 border-neutral-300">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Sushi Menüsünü Gör</span>
                </Button>
              </Link>
            </div>

            {/* Trust & Service Highlights */}
            <div className="pt-6 border-t border-orange-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-amber-500 font-black text-lg">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>4.9 / 5</span>
                </div>
                <span className="text-xs text-neutral-500 font-medium">Bağlıca'nın Favorisi</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-orange-600 font-black text-lg">
                  <Clock className="w-4 h-4" />
                  <span>30 Dk</span>
                </div>
                <span className="text-xs text-neutral-500 font-medium">Hızlı VIP Teslimat</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-emerald-600 font-black text-lg">
                  <ShieldCheck className="w-4 h-4" />
                  <span>%100 Taze</span>
                </div>
                <span className="text-xs text-neutral-500 font-medium">Günlük Malzemeler</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Visual Container */}
            <div className="relative w-full max-w-[480px] aspect-square rounded-[40px] p-3.5 bg-gradient-to-tr from-amber-400/30 via-white to-orange-400/30 shadow-2xl shadow-orange-500/15">
              <div className="relative w-full h-full rounded-[32px] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80"
                  alt="Afiyetle Fine Dining ve Taze Sushi"
                  fill
                  priority
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 500px"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent" />

                {/* Floating Chef Recommendation badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-sm">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-orange-600 uppercase tracking-wider">Şefin Gurme Seçkisi</p>
                      <h4 className="text-sm font-extrabold text-neutral-900">Dragon Flame Roll & Wagyu</h4>
                    </div>
                  </div>
                  <Link href="/menu">
                    <span className="text-xs font-bold text-neutral-900 hover:text-orange-600 underline">İncele</span>
                  </Link>
                </div>
              </div>

              {/* Floating Top Mini Card */}
              <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-orange-100 flex items-center gap-3">
                <span className="text-2xl">🍣</span>
                <div>
                  <p className="text-xs font-black text-neutral-900">Taze Sushi Sanatı</p>
                  <p className="text-[10px] text-neutral-500">Bağlıca'da ayrıcalıklı lezzet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
