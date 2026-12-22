# Problem Tanımı, Mimari ve UML

Diyagramlar [Mermaid](https://mermaid.js.org/) ile yazılmıştır, GitHub üzerinde otomatik çizilir.

## 1. Problem tanımı

Restoranlarda telefonla sipariş almak hata ve zaman kaybına yol açar: ürün ve fiyat yanlış
anlaşılır, sipariş notu kaybolur, müşteri siparişin nerede olduğunu bilemez.

Afiyetle sipariş sistemi bu sorunu çözen bir web uygulamasıdır. Müşteri:

1. Menüyü kategori, arama ve etiketlerle gezer.
2. Ürünü ekstralarıyla ve notuyla sepete ekler.
3. Teslimat bilgisini girip ödeme yöntemini seçer.
4. Sipariş numarasını alır ve siparişin durumunu takip eder.

Kapsam dışı: gerçek ödeme alma, gerçek kurye takibi ve sunucu tarafı veritabanı. Ödeme ve takip
okul projesi kapsamında simülasyondur. Veriler tarayıcının `localStorage` alanında tutulur.

### Temel iş kuralları

| Kural | Değer |
|---|---|
| Ücretsiz teslimat eşiği | 500 ₺ ve üzeri |
| Teslimat ücreti | 40 ₺ (eşiğin altında), boş sepette 0 ₺ |
| Kupon | `AFIYETLE25`: %25 indirim, `BAGLICA`: ücretsiz kurye |
| Birim fiyat | ürün fiyatı + seçilen ekstraların toplamı |
| Aynı satır | aynı ürün ve aynı ekstra seti (seçim sırası önemsiz) |
| Sipariş numarası | `SIP-` + 5 haneli sayı |

## 2. Sınıf diyagramı (veri modeli)

Tipler [src/types/index.ts](../src/types/index.ts) dosyasındadır.

```mermaid
classDiagram
    class Category {
        +CategoryId id
        +string name
        +string description
        +string iconName
        +string image
    }
    class Product {
        +string id
        +string name
        +string description
        +number price
        +number originalPrice
        +CategoryId categoryId
        +string image
        +number rating
        +string preparationTime
        +boolean isAvailable
        +FoodTag[] tags
    }
    class CustomizationGroup {
        +string id
        +string name
        +checkbox|radio type
    }
    class CustomizationOption {
        +string id
        +string name
        +number price
    }
    class SelectedCustomization {
        +string groupName
        +string optionName
        +number price
    }
    class CartItem {
        +number quantity
        +string specialInstructions
        +number unitPrice
    }
    class Customer {
        +string fullName
        +string phone
        +string deliveryAddress
        +string orderNotes
    }
    class Order {
        +string id
        +string createdAt
        +number subtotal
        +number deliveryFee
        +number discount
        +number total
        +PaymentMethod paymentMethod
        +OrderStatus status
        +string estimatedDeliveryTime
    }
    class OrderStatus {
        <<enumeration>>
        Sipariş Alındı
        Hazırlanıyor
        Yola Çıktı
        Teslim Edildi
    }
    class PaymentMethod {
        <<enumeration>>
        cash_on_delivery
        card_on_delivery
        credit_card_online
    }

    Category "1" --> "*" Product : içerir
    Product "1" o-- "*" CustomizationGroup : sunar
    CustomizationGroup "1" *-- "*" CustomizationOption
    CartItem "*" --> "1" Product
    CartItem "1" o-- "*" SelectedCustomization : seçilen ekstralar
    Order "1" *-- "*" CartItem
    Order "*" --> "1" Customer
    Order --> OrderStatus
    Order --> PaymentMethod
```

## 3. Katman diyagramı

```mermaid
flowchart LR
    subgraph Sayfalar["src/app (sayfalar)"]
        P1["/ ana sayfa"]
        P2["/menu"]
        P3["/cart"]
        P4["/checkout"]
        P5["/order-success/[id]"]
        P6["/orders/[id]"]
    end
    subgraph Bilesenler["src/components"]
        C1[home]
        C2[menu]
        C3[cart]
        C4[checkout]
        C5[shared]
    end
    S["useCartStore (Zustand)"]
    O["orderService (storage.ts)"]
    D["mock-data.ts"]
    L[("localStorage")]

    Sayfalar --> Bilesenler
    Bilesenler --> S
    Bilesenler --> D
    P4 --> O
    P5 --> O
    P6 --> O
    S --> L
    O --> L
```

- **Sayfalar** yalnızca yerleşimi kurar, iş kuralları store ve yardımcı fonksiyonlardadır.
- **useCartStore** sepet durumunu, tutar hesaplarını ve `localStorage` kalıcılığını yönetir.
- **orderService** siparişleri kaydeder, numarayla bulur ve durumunu günceller.
- **mock-data.ts** kategori, ürün, yorum ve restoran bilgisini barındırır (sunucu yok).

## 4. Sipariş verme akışı (sıra diyagramı)

```mermaid
sequenceDiagram
    actor M as Müşteri
    participant Menu as /menu
    participant Sepet as useCartStore
    participant Odeme as /checkout
    participant Servis as orderService
    participant Takip as /orders/[id]

    M->>Menu: ürünü seç, ekstra ekle
    Menu->>Sepet: addItem(ürün, adet, not, ekstralar)
    M->>Odeme: formu doldur, ödeme yöntemini seç
    Odeme->>Odeme: Zod ile doğrula
    alt geçersiz alan
        Odeme-->>M: hata mesajı
    else geçerli
        Odeme->>Sepet: getSubtotal, getDeliveryFee
        Odeme->>Servis: sipariş kaydet (SIP-XXXXX)
        Odeme->>Sepet: clearCart()
        Odeme-->>M: sipariş onayı
    end
    M->>Takip: canlı takip
    Takip->>Servis: durumu güncelle
```

## 5. Sipariş durumları

```mermaid
stateDiagram-v2
    [*] --> SiparisAlindi: sipariş verildi
    SiparisAlindi: Sipariş Alındı
    Hazirlaniyor: Hazırlanıyor
    YolaCikti: Yola Çıktı
    TeslimEdildi: Teslim Edildi
    SiparisAlindi --> Hazirlaniyor
    Hazirlaniyor --> YolaCikti
    YolaCikti --> TeslimEdildi
    TeslimEdildi --> [*]
```

## 6. OOP notu

Proje TypeScript ve React ile yazılmıştır. Sınıf tabanlı kalıtım yerine arayüzler (`interface`),
birleşim tipleri (`union type`), bileşen kompozisyonu ve kapsülleme (store içinde durum ile
işlemlerin bir arada tutulması) kullanılır. `Button` ve `Badge` bileşenlerinin props arayüzleri
HTML elementlerinin arayüzlerini genişletir (`extends`).
