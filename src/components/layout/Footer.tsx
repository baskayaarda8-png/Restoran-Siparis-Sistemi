import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Heart, ShieldCheck, Truck, Sparkles } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/mock-data";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300 pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Highlights Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-neutral-800/80">
          <div className="flex items-center gap-4 p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800/80 hover:border-amber-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Bağlıca VIP Kurye</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Termal ısı muhafazalı ambalajlarla ortalama 30 dakikada kapınızda.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800/80 hover:border-amber-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Taze Sushi & Dry-Aged</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Günlük taze deniz ürünleri ve meşe ateşinde dinlendirilmiş etler.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800/80 hover:border-amber-500/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Güvenli & Temassız Hizmet</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Kapıda nakit, kredi kartı veya online demo ödeme seçeneği.</p>
            </div>
          </div>
        </div>

        {/* 4 Column Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-amber-500/40 flex items-center justify-center text-white shadow-md">
                <span className="font-black text-amber-400 tracking-wider text-lg">A</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Afiyetle<span className="text-amber-500 font-black">.</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              {RESTAURANT_INFO.description}
            </p>
            <div className="pt-2">
              <span className="inline-block px-3 py-1 bg-neutral-900 text-amber-400 text-xs font-semibold rounded-xl border border-neutral-800">
                Ankara Bağlıca Fine Dining Deneyimi
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm sm:text-base mb-4 tracking-wide">Hızlı Bağlantılar</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-amber-400 transition-colors">
                  Afiyetle Gurme Menü
                </Link>
              </li>
              <li>
                <Link href="/menu?category=sushi-asya" className="hover:text-amber-400 transition-colors text-amber-300 font-semibold">
                  🍣 Sushi & Asya Mutfağı
                </Link>
              </li>
              <li>
                <Link href="/menu?category=makarnalar" className="hover:text-amber-400 transition-colors">
                  🍝 Taze El Yapımı Makarnalar
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-amber-400 transition-colors">
                  Sepetim
                </Link>
              </li>
              <li>
                <Link href="/#firsatlar" className="hover:text-amber-400 transition-colors">
                  Özel Fırsatlar & İndirimler
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-sm sm:text-base mb-4 tracking-wide">Menü Seçkileri</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link href="/menu?category=sushi-asya" className="hover:text-amber-400 transition-colors">
                  Sushi & Asya Tabakları
                </Link>
              </li>
              <li>
                <Link href="/menu?category=burgerler" className="hover:text-amber-400 transition-colors">
                  Wagyu & Gurme Burgerler
                </Link>
              </li>
              <li>
                <Link href="/menu?category=durumler" className="hover:text-amber-400 transition-colors">
                  Tandır Lavaş Dürümler
                </Link>
              </li>
              <li>
                <Link href="/menu?category=kahvalti" className="hover:text-amber-400 transition-colors">
                  Gurme Serpme Kahvaltı
                </Link>
              </li>
              <li>
                <Link href="/menu?category=kahveler" className="hover:text-amber-400 transition-colors">
                  Sıcak & Soğuk Kahveler
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours with Ankara Bağlıca */}
          <div id="iletisim">
            <h3 className="text-white font-bold text-sm sm:text-base mb-4 tracking-wide">Konum & İletişim</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium text-white">{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold text-white">{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{RESTAURANT_INFO.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Afiyetle Restoran. Tüm hakları saklıdır. Bağlıca / Ankara.</p>
          <p className="flex items-center gap-1.5">
            <span>Ustalık ve tutkuyla sunulur</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
