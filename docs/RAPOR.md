# Afiyetle Restoran Sipariş Sistemi - Proje Raporu

> **Taslak.** `[DOLDURUN]` işaretli yerler ekip tarafından tamamlanmalıdır (ders adı, tarih, ekran
> görüntüleri, kişisel katkılar). Geri kalan her bilgi kod ve GitHub geçmişinden alınmıştır.

| | |
|---|---|
| Ders | [DOLDURUN] |
| Ekip | Doruk Can Yenal, Arda Başkaya, Volkan Güçtekin |
| Depo | https://github.com/baskayaarda8-png/Restoran-Siparis-Sistemi |
| Canlı demo | https://my-projecktrestrora.vercel.app/ |
| Teslim tarihi | [DOLDURUN] |

## 1. Özet

Afiyetle, Ankara Bağlıca'daki bir restoran için geliştirilmiş web tabanlı sipariş sistemidir.
Müşteri menüyü gezer, ürünleri ekstralarıyla sepete ekler, teslimat bilgisini girer ve siparişini
adım adım takip eder. Uygulama Next.js 14 ve TypeScript ile yazılmıştır. Sepet ve siparişler
tarayıcıda saklanır, ayrı bir sunucu veya veritabanı yoktur.

## 2. Problem tanımı

Telefonla sipariş almak hata ve zaman kaybına yol açar: ürün ve fiyat yanlış anlaşılır, sipariş
notu kaybolur, müşteri siparişin durumunu bilemez. Hedef, siparişin baştan sona dijital ve
izlenebilir olmasıdır. Ayrıntılı problem tanımı, iş kuralları ve UML diyagramları:
[MIMARI.md](MIMARI.md).

## 3. Gereksinimler

**İşlevsel**

1. Menü kategorilere ayrılmış olmalı, arama ve etiketle filtrelenebilmeli.
2. Ürün detayı gösterilmeli, burgerlerde ekstra et ve sos seçilebilmeli.
3. Sepette adet değiştirme, ürün silme ve sepeti temizleme yapılabilmeli.
4. 500 ₺ ve üzeri siparişte teslimat ücretsiz, altında 40 ₺ olmalı. Kupon kodu uygulanabilmeli.
5. Teslimat formu doğrulanmalı, ödeme yöntemi seçilebilmeli.
6. Sipariş numarası üretilmeli, sipariş durumu takip edilebilmeli.
7. Sayfa yenilenince sepet ve siparişler kaybolmamalı.

**İşlevsel olmayan**

- Telefon ekranına uyumlu arayüz.
- Türkçe arayüz ve Türk Lirası biçimi.
- Hesap kurallarının otomatik testlerle korunması.

## 4. Tasarım

Katmanlar: sayfalar (`src/app`), bileşenler (`src/components`), durum yönetimi (`src/store`),
yardımcı ve kayıt işlevleri (`src/lib`), veri (`src/data`), tipler (`src/types`).

| Karar | Gerekçe |
|---|---|
| Next.js 14 App Router | Sayfa tabanlı yönlendirme, tek projede arayüz ve derleme |
| TypeScript | Veri modelini (`Product`, `CartItem`, `Order`) tipleriyle güvence altına alır |
| Zustand + persist | Küçük ve basit sepet durumu, `localStorage` ile kalıcılık |
| React Hook Form + Zod | Form doğrulama kurallarının tek yerde, tip güvenli tanımı |
| Mock veri (`mock-data.ts`) | Sunucu gerektirmeden 14 kategori ve 140'tan fazla ürün |

Sınıf, katman, sıra ve durum diyagramları: [MIMARI.md](MIMARI.md).

**OOP yaklaşımı.** Proje sınıf tabanlı değil, TypeScript'in arayüz ve birleşim tipleriyle
modellenmiştir: veri modeli `interface`'lerle, sabit değer kümeleri (`OrderStatus`, `PaymentMethod`)
birleşim tipleriyle, arayüz parçaları bileşen kompozisyonuyla kurulmuştur. Kapsülleme, sepet
durumu ile işlemlerinin `useCartStore` içinde bir arada tutulmasıyla sağlanır.

## 5. Gerçekleştirme

| Sayfa | İşlev |
|---|---|
| `/` | Ana sayfa: hero, kategoriler, popüler ürünler, yorumlar |
| `/menu` | Arama, kategori ve etiket filtresi, ürün detay penceresi |
| `/cart` | Adet değiştirme, kupon, teslimat ücreti ilerleme çubuğu |
| `/checkout` | Doğrulamalı teslimat formu, ödeme yöntemi seçimi |
| `/order-success/[id]` | Sipariş onayı ve numarası (`SIP-XXXXX`) |
| `/orders/[id]` | 4 aşamalı sipariş takibi (simülasyon) |

Kod büyüklüğü yaklaşık 6.000 satırdır. Bunun büyük kısmı menü verisini tutan `mock-data.ts`
dosyasıdır. 30 React bileşeni ve sayfası vardır.

**Bilinen sınırlar:** ödeme ve kurye takibi simülasyondur. Veriler yalnızca kullanıcının
tarayıcısındadır, cihazlar arasında paylaşılmaz. Sipariş durumunu müşteri kendisi ilerletir,
restoran tarafında bir yönetim paneli yoktur.

## 6. Test ve kalite

Testler Vitest ile yazılmıştır (`npm test`). Sonuç: **2 dosya, 26 test, hepsi geçiyor.**

| Dosya | Test | Kapsam |
|---|---|---|
| `src/store/useCartStore.test.ts` | 19 | Ekleme, aynı ürün ve ekstra birleştirme, ekstra sırası, birim fiyat, adet değiştirme, silme, ara toplam, teslimat ücreti eşiği |
| `src/lib/utils.test.ts` | 7 | Sipariş numarası biçimi, para birimi biçimi, sınıf birleştirme |

**Testlerin bulduğu hata.** `formatCurrency(137.5)` çıktısı `₺137,5` idi. Kuruşlu tutarlar
(örneğin %25 kupon indirimi sonrası) yanlış biçimlenebiliyordu. Düzeltildi: `₺137,50`
(commit `c408e32`).

Kapsam dışı kalanlar: bileşen testleri, kupon hesabı (arayüz bileşeni içinde olduğu için doğrudan
test edilemiyor) ve uçtan uca testler. Kupon mantığının ayrı bir fonksiyona çıkarılması, bir
sonraki adım olarak önerilir.

## 7. GitHub süreci

Depo `baskayaarda8-png/Restoran-Siparis-Sistemi` altındadır. Çalışma düzeni:

- Değişiklikler konuya göre ayrı branch'lerde yapılır: `chore/gitignore`, `test/birim-testleri`,
  `docs/uml-ve-mimari`, `docs/rapor`.
- Commit mesajları ne yapıldığını Türkçe ve öz biçimde anlatır (`Ekle ...`, `Düzelt ...`).
- Birleştirmeler `main`'e birleştirme commit'iyle yapılır (`--no-ff`), böylece branch geçmişi
  korunur.

Proje geçmişi:

| Tarih | Kim | Ne |
|---|---|---|
| 2026-09-29 | Arda Başkaya | Depo kuruldu, ekip rolleri README'ye yazıldı |
| 2026-12-01 | Doruk Can Yenal | İlk proje dosyaları yüklendi |
| 2026-12-07 | Arda Başkaya | README güncellendi |
| 2026-12-21 | Volkan Güçtekin | v1 ve menü görselleri yenilendi |
| 2026-12-23 | Volkan Güçtekin | `.gitignore`, testler, UML, rapor, README düzeni |

> Dürüst not: ilk aşamada çalışma tek `main` dalında ve toplu yüklemelerle yürütülmüştür.
> Branch ve birleştirme düzeni son aşamada oturtulmuştur. [DOLDURUN: ekip olarak bundan sonra
> nasıl çalışacağınızı veya bu sürecin neden böyle yürüdüğünü yazın.]

## 8. Ekip ve görev dağılımı

| Üye | Rol | Katkı |
|---|---|---|
| Doruk Can Yenal | GitHub sorumlusu | [DOLDURUN] |
| Arda Başkaya | Tasarım sorumlusu | [DOLDURUN] |
| Volkan Güçtekin | Test / kalite sorumlusu | Birim testleri, `.gitignore`, hata düzeltmesi, UML, rapor, README |

## 9. Sonuç ve gelecek çalışmalar

Sistem, bir müşterinin menüden siparişe ve sipariş takibine kadar olan akışını uçtan uca
karşılar. Hesap kuralları testlerle korunur.

Geliştirilebilecekler:

1. Gerçek bir arka uç ve veritabanı (siparişlerin restoranda görünmesi için).
2. Restoran için yönetim paneli ve sipariş durumunu restoranın ilerletmesi.
3. Kupon mantığının ayrı bir modüle taşınıp test edilmesi.
4. Bileşen ve uçtan uca testler.
5. Gerçek ödeme entegrasyonu.

## 10. Ekran görüntüleri

[DOLDURUN: ana sayfa, menü, sepet, ödeme, sipariş takibi ekran görüntüleri. Dosyaları
`docs/ekran/` klasörüne koyup buraya `![açıklama](ekran/dosya.png)` ile ekleyin.]
