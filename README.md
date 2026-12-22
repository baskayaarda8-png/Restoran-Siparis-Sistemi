# Afiyetle - Restoran Sipariş Sistemi

Ankara Bağlıca merkezli Afiyetle restoranı için geliştirilmiş, müşteri odaklı sipariş platformu.
Menüden ürün seçilir, sepet oluşturulur, teslimat bilgileri girilir ve verilen sipariş
adım adım takip edilir. Sepet ve siparişler tarayıcının `localStorage` alanında saklanır,
sayfa yenilenince veya kapatılıp açılınca kaybolmaz.

Canlı demo: https://my-projecktrestrora.vercel.app/

## Özellikler

- 14 kategoride 140'tan fazla ürün (Kahvaltı, Burgerler, Pizzalar, Kebaplar, Sushi & Asya Mutfağı, Tatlılar, Kahveler ve diğerleri)
- Canlı arama, kategori filtresi ve etiket filtresi (Popüler, Şefin Seçimi, Acılı, Vejetaryen)
- Ürün detay penceresi ve hızlı sepete ekleme, burgerlerde ekstra et ve sos seçimi
- Sepette adet artırma/azaltma, ürün silme, sepeti temizleme
- 500 ₺ üzeri siparişlerde ücretsiz teslimat (altında 40 ₺), ilerleme çubuğuyla gösterilir
- Kupon kodu: `AFIYETLE25` (%25 indirim), `BAGLICA` (ücretsiz kurye)
- Ad Soyad, telefon ve açık adres doğrulaması (React Hook Form + Zod)
- Ödeme yöntemi seçimi: kapıda nakit, kapıda kredi kartı, online kredi kartı (simülasyon)
- Benzersiz sipariş numarası (`SIP-XXXXX`) ve tahmini teslimat süresi (30-45 dakika)
- Canlı sipariş takibi: Sipariş Alındı, Hazırlanıyor, Yola Çıktı, Teslim Edildi
- Telefon ekranına da uyan arayüz

## Sayfalar

| Rota | Sayfa | İçerik |
|---|---|---|
| `/` | Ana Sayfa | Hero, vitrin kategorileri, popüler lezzetler, şefin tadım fırsatları, restoran hikayesi, misafir yorumları |
| `/menu` | Menü | Kategoriler, arama, etiket filtreleri, ürün detayı |
| `/cart` | Sepet | Adet değiştirme, ara toplam, kupon, teslimat ücreti |
| `/checkout` | Ödeme ve Teslimat | Teslimat formu, ödeme yöntemi, sipariş özeti |
| `/order-success/[id]` | Sipariş Onayı | Sipariş numarası, ürünler, adres, takip butonu |
| `/orders/[id]` | Sipariş Takibi | 4 aşamalı durum çizelgesi ve simülasyon butonları |

## Çalıştırma

Node.js **18 veya üstü** gerekir. İlk kurulumda internet gerekir.

```sh
npm install      # bağımlılıkları kur
npm run dev      # geliştirme sunucusu: http://localhost:3000
```

Üretim derlemesini denemek için:

```sh
npm run build
npm run start
```

Birim testlerini çalıştırmak için:

```sh
npm test
```

Testler [Vitest](https://vitest.dev/) ile yazılmıştır (26 test): sepete ekleme, aynı ürün ve ekstra
birleştirme, adet değiştirme, ara toplam, teslimat ücreti eşiği (`src/store/useCartStore.test.ts`)
ile para birimi biçimi ve sipariş numarası üretimi (`src/lib/utils.test.ts`).

Sepet ve siparişleri sıfırlamak için tarayıcıda site verilerini (`localStorage`) temizlemek yeterlidir.

## Kullanım örneği

1. `/menu` sayfasında bir kategori seçin ya da arama kutusuna `burger` yazın.
2. Ürüne tıklayıp detayı açın, isteğe bağlı ekstraları seçin ve **Sepete Ekle** deyin.
3. `/cart` sayfasında adedi değiştirin. Toplam 500 ₺'yi geçince teslimat ücretsiz olur.
4. Kupon alanına `AFIYETLE25` yazın: ara toplamdan %25 indirim düşer.
5. **Siparişe Devam Et** ile `/checkout` sayfasına geçin, formu doldurun, ödeme yöntemini seçin.
   Alanlar boş veya hatalıysa sipariş verilmez, hata mesajı gösterilir.
6. Onay sayfasında `SIP-XXXXX` numarasını görürsünüz. **Siparişimi Canlı Takip Et** ile durum
   çizelgesine geçip simülasyon butonlarıyla siparişi teslim edilene kadar ilerletebilirsiniz.
   Takip gerçek bir kurye sistemine bağlı değildir, okul projesi kapsamında bir simülasyondur.
7. Sayfayı yenileyin: sepet ve sipariş aynen yerinde durur.

## Teknolojiler

| Alan | Kullanılan |
|---|---|
| Framework | Next.js 14 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS (Shadcn UI tasarım prensipleri) |
| İkonlar | Lucide React |
| Durum yönetimi | Zustand + `localStorage` kalıcılığı |
| Form ve doğrulama | React Hook Form + Zod |
| Bildirimler | Sonner |

Renk paleti: birincil `#F97316` (turuncu), arka plan `#FFF7ED` (krem), koyu `#171717`,
ikincil `#64748B` (arduvaz gri). Para birimi Türk Lirası (₺), arayüz dili Türkçe.

## Yapı

Problem tanımı, UML diyagramları (sınıf, katman, sıra, durum) ve iş kuralları:
[docs/MIMARI.md](docs/MIMARI.md). Proje raporu: [docs/RAPOR.md](docs/RAPOR.md).

```text
src/
├── app/           Sayfalar (ana sayfa, menu, cart, checkout, order-success, orders)
├── components/    cart, checkout, home, layout, menu ve shared bileşenleri
├── data/          mock-data.ts: kategoriler, ürünler, yorumlar, kampanyalar, restoran bilgisi
├── lib/           storage.ts (sipariş kaydı), utils.ts (para birimi, sipariş numarası), useMounted.ts
├── store/         useCartStore.ts: sepet durumu (Zustand)
└── types/         Ortak TypeScript tipleri
```

Menü ve görsel adresleri `src/data/mock-data.ts` içindedir. Görseller Unsplash ve
Wikimedia Commons'tan (Creative Commons / kamu malı lisanslı dosyalar) alınmıştır.

## Ekip

| Üye | Rol |
|---|---|
| Doruk Can Yenal | **GitHub sorumlusu** |
| Arda Başkaya | **Tasarım sorumlusu** |
| Volkan Güçtekin | **Test / kalite sorumlusu** |
