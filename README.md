# Afiyetle - Fine Dining, Taze Sushi & Gurme Restoran (Ankara Bağlıca)
https://my-projecktrestrora.vercel.app/
Modern, şık ve lüks bir restoran deneyimi sunan müşteri odaklı Next.js sipariş platformu. Ankara Bağlıca merkezli Afiyetle; taze sushi roll'ları, Wagyu burgerler, zırh kebapları, taş fırın pizzalar ve el yapımı artisan tatlılar sunar.

## 🚀 Teknolojik Altyapı

- **Framework**: Next.js 14 (App Router)
- **Dil**: TypeScript
- **Stil & Tasarım**: Tailwind CSS (Shadcn UI tasarım prensipleri)
- **İkonlar**: Lucide React
- **Durum Yönetimi (State)**: Zustand + LocalStorage Kalıcılığı (Persist)
- **Form & Doğrulama**: React Hook Form + Zod
- **Bildirimler**: Sonner (Toast)

---

## 🎨 Tasarım & Renk Paleti

- **Birincil (Primary)**: `#F97316` (Sıcak Gurme Turuncu)
- **Arka Plan (Background)**: `#FFF7ED` (Hafif Krem/Keten)
- **Koyu (Dark)**: `#171717` (Derin Lüks Kömür Siyahı)
- **Beyaz**: `#FFFFFF`
- **İkincil**: `#64748B` (Şık Arduvaz Grisi)
- **Para Birimi**: Türk Lirası (₺)
- **Dil**: Türkçe

---

## 🧭 Sayfa Rotaları (Routes)

1. `/` – **Ana Sayfa**: Hero bölümü, vitrin kategorileri, popüler lezzetler, şefin tadım fırsatları, restoran hikayesi, misafir yorumları ve zengin footer.
2. `/menu` – **Gurme Menü**: 7 kategori (Burgerler, Pizzalar, Kebaplar, Ana Yemekler, Salatalar, Tatlılar, İçecekler), canlı arama, etiket filtreleme (Popüler, Şefin Seçimi, Acılı, Vejetaryen), detay modalı ve hızlı sepete ekleme.
3. `/cart` – **Alışveriş Sepeti**: Ürün adedi artırma/azaltma, silme, ara toplam, 500 ₺ üzeri ücretsiz kargo ilerleme çubuğu, kupon kodu simülatörü (`AFIYETLE25`), sepeti temizleme ve siparişe devam etme.
4. `/checkout` – **Ödeme & Teslimat**: React Hook Form + Zod doğrulama (Ad Soyad, Telefon, Açık Adres, Sipariş Notu), kapıda nakit, kapıda kredi kartı ve online kredi kartı simülasyonu.
5. `/order-success/[id]` – **Sipariş Onayı**: Benzersiz sipariş numarası (`SIP-XXXXX`), tahmini teslimat süresi, sipariş edilen ürünler, adres dökümü, ana sayfaya dönüş ve canlı sipariş takip butonları.
6. `/orders/[id]` – **Canlı Sipariş Takibi**: 4 aşamalı görsel durum zaman çizelgesi (*Sipariş Alındı* ➔ *Hazırlanıyor* ➔ *Yola Çıktı* ➔ *Teslim Edildi*), interaktif simülasyon kontrol butonları ve sipariş detayı.

---

## 💻 Çalıştırma Talimatları

Projeyi yerel bilgisayarınızda başlatmak için terminalde aşağıdaki komutları çalıştırabilirsiniz:

```bash
# Bağımlılıklar zaten kurulmuştur. Geliştirme sunucusunu başlatmak için:
npm run dev
```

Ardından tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açabilirsiniz.

### Üretim Derlemesi Testi:
```bash
npm run build
npm run start
```

## Görsel Kaynakları

Menü ve kategori görselleri Unsplash ve Wikimedia Commons'tan (Creative Commons / kamu malı lisanslı dosyalar) alınmıştır. Her ürün ve kategori için benzersiz bir görsel kullanılır; görsel adresleri `src/data/mock-data.ts` içindedir.