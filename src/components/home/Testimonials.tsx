import React from "react";
import Image from "next/image";
import { Star, Quote, MessageSquare } from "lucide-react";
import { TESTIMONIALS } from "@/data/mock-data";

export function Testimonials() {
  return (
    <section id="yorumlar" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Misafir Deneyimleri</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
            Neden Bizi Tercih Ediyorlar?
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2">
            Binlerce gurme misafirimizin Afiyetle lezzetleri hakkındaki samimi düşünceleri.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="relative p-8 rounded-3xl bg-orange-50/40 border border-orange-100 flex flex-col justify-between hover:shadow-cardHover hover:border-orange-200 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 rounded-2xl bg-white text-primary flex items-center justify-center shadow-sm mb-6 border border-orange-100">
                <Quote className="w-5 h-5 fill-primary" />
              </div>

              {/* Comment text */}
              <p className="text-neutral-700 text-sm leading-relaxed mb-8 flex-1 italic">
                "{item.comment}"
              </p>

              {/* Author & Rating */}
              <div className="flex items-center justify-between pt-4 border-t border-orange-200/50">
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/20">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">{item.name}</h4>
                    <p className="text-xs text-neutral-500">{item.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
