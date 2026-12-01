import React from "react";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/shared/Button";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 max-w-lg mx-auto">
      <div className="w-24 h-24 rounded-3xl bg-orange-100 flex items-center justify-center text-primary mb-6 shadow-inner animate-fade-in">
        <ShoppingBag className="w-12 h-12" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight mb-3">
        Sepetinizde Ürün Bulunmuyor
      </h2>

      <p className="text-sm sm:text-base text-neutral-600 mb-8 leading-relaxed max-w-md">
        Henüz sepetinize lezzetli bir ürün eklemediniz. Usta şeflerimizin hazırladığı gurme menümüzü hemen keşfedin!
      </p>

      <Link href="/menu">
        <Button size="lg" className="gap-2 shadow-xl shadow-primary/25">
          <span>Menüyü Keşfet & Sipariş Ver</span>
          <ArrowRight className="w-5 h-5" />
        </Button>
      </Link>
    </div>
  );
}
