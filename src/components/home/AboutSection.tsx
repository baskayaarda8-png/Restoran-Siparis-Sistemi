import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/shared/Button";

export function AboutSection() {
  return (
    <section id="hakkimizda" className="py-20 sm:py-24 bg-brandBg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
                alt="Afiyetle Şef Mutfak"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Overlapping Secondary Image showing Sushi */}
            <div className="hidden sm:block absolute -bottom-8 -right-8 w-60 h-60 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80"
                alt="Afiyetle Taze Sushi Sanatı"
                fill
                sizes="250px"
                className="object-cover object-center"
              />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute top-6 left-6 bg-neutral-950 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3.5 border border-amber-500/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-black text-2xl text-white shadow-sm">
                A
              </div>
              <div>
                <p className="text-xs uppercase font-extrabold text-amber-400">Ankara Bağlıca</p>
                <p className="text-sm font-extrabold text-white">Fine Dining Mutfak</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Afiyetle Hikayesi & Tutkusu</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight leading-tight">
              Ankara Bağlıca'da <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600">
                Gastronominin Zirvesi
              </span>
            </h2>

            <p className="text-base text-neutral-600 leading-relaxed">
              Afiyetle olarak, Ankara Bağlıca'da yemek deneyimini sıradanlıktan çıkarıp sanata dönüştürüyoruz. 
              Günlük taze temin edilen sushi balıklarından, zırhla çekilen kuzu kebaplarına; 48 saat fermente taş fırın pizzalarından sıcak Antep fıstıklı tatlılara kadar her tabak şeflerimizin imzasını taşır.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-neutral-800">
                  Japon sushi ustalarının elinden çıkan günlük taze roll ve nigiri çeşitleri
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-neutral-800">
                  Meşe kömürü ateşi ve dry-aged dinlendirilmiş özel et tabakları
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-neutral-800">
                  Bağlıca ve çevre bölgelere özel VIP ısı yalıtımlı hızlı teslimat filosu
                </span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link href="/menu">
                <Button size="lg" className="gap-2">
                  <span>Lüks Menüyü İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
