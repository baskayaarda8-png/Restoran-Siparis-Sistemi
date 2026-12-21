"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu as MenuIcon, X, Sparkles, Clock, Phone, MapPin, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/lib/useMounted";
import { RESTAURANT_INFO } from "@/data/mock-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const mounted = useMounted();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const totalItemsCount = useCartStore((state) => state.getTotalItemsCount());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Menü & Sushi", href: "/menu" },
    { label: "Hakkımızda", href: "/#hakkimizda" },
    { label: "Gurme Fırsatlar", href: "/#firsatlar" },
    { label: "İletişim", href: "/#iletisim" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top micro bar with Ankara Bağlıca location */}
      <div className="hidden md:block bg-neutral-950 text-neutral-300 text-xs py-2 px-4 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Bağlıca Mah. Hilal Cad. No: 18, Etimesgut / Ankara</span>
            </span>
            <span className="flex items-center gap-1.5 text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              {RESTAURANT_INFO.workingHours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-amber-400 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Bağlıca İçi 500 ₺ Üzeri Ücretsiz Kurye</span>
            </span>
            <span className="flex items-center gap-1.5 font-bold text-white bg-neutral-900 px-2.5 py-0.5 rounded-full border border-neutral-800">
              <Phone className="w-3 h-3 text-amber-400" />
              {RESTAURANT_INFO.phone}
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className={cn(
          "w-full px-4 sm:px-6 lg:px-8 transition-all duration-300",
          isScrolled
            ? "glass-nav shadow-md py-3.5 border-b border-orange-200/50"
            : "bg-white/95 backdrop-blur-md py-4.5 border-b border-orange-100/50"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo: Afiyetle */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/30 flex items-center justify-center text-white shadow-md shadow-amber-500/10 group-hover:border-amber-400 transition-all duration-300 group-hover:scale-105">
              <span className="font-black text-xl tracking-wider bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                A
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-neutral-950 leading-none">
                  Afiyetle
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              </div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mt-1">
                Fine Dining & Sushi • Bağlıca
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-sm font-bold transition-all duration-200 relative py-1",
                    isActive
                      ? "text-orange-600 font-extrabold"
                      : "text-neutral-700 hover:text-orange-600"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons: Cart & Order CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/menu"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Menüyü Aç</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </Link>

            {/* Shopping Cart Button with Luxury Badge */}
            <Link
              href="/cart"
              className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-orange-50/80 hover:bg-orange-100/90 text-neutral-900 hover:text-orange-600 transition-all duration-200 border border-orange-200/80 group shadow-xs hover:scale-105"
              aria-label="Sepeti Görüntüle"
            >
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110 text-neutral-800 group-hover:text-orange-600" />
              {mounted && totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40 animate-scale-in border border-white">
                  {totalItemsCount > 99 ? "99+" : totalItemsCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-2xl bg-neutral-100 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-200 transition-colors"
              aria-label="Menüyü Aç/Kapat"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-orange-100 animate-slide-up pb-4">
            <div className="flex flex-col space-y-2">
              <div className="px-4 py-1 text-xs font-semibold text-neutral-500">
                📍 Bağlıca Mah. Hilal Cad. No: 18, Ankara
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2.5 rounded-xl text-sm font-bold text-neutral-800 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 px-4">
                <Link
                  href="/menu"
                  className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white font-bold rounded-2xl shadow-md text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Menüyü Keşfet & Sipariş Ver
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
