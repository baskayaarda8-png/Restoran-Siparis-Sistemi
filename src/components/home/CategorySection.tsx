import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/mock-data";

export function CategorySection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-extrabold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Afiyetle Seçkin Menü</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
              Gurme Lezzet Kategorileri
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-xl">
              Taze sushi çeşitlerinden dry-aged etlere, odun fırını pizzasından geleneksel künefeye kadar keşfe çıkın.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 group self-start md:self-auto"
          >
            <span>Tüm Menüyü Gör ({CATEGORIES.length} Kategori)</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Categories Grid (8 categories) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/menu?category=${category.id}`}
              className="group relative overflow-hidden rounded-[28px] bg-neutral-900 p-5 aspect-[4/3] flex flex-col justify-end shadow-card hover:shadow-cardHover hover:-translate-y-1.5 transition-all duration-300 border border-neutral-100"
            >
              {/* Category Background Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/45 to-transparent" />

              {/* Text content */}
              <div className="relative z-10 space-y-1">
                <h3 className="text-base sm:text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                  {category.name}
                </h3>
                <p className="text-[11px] sm:text-xs text-neutral-300 line-clamp-1">
                  {category.description}
                </p>
                <div className="pt-2 flex items-center text-xs font-bold text-amber-400 group-hover:text-amber-300 gap-1">
                  <span>Lezzetleri Keşfet</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
