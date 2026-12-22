import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "./useCartStore";
import { RESTAURANT_INFO } from "@/data/mock-data";
import type { Product, SelectedCustomization } from "@/types";

function makeProduct(id: string, price: number): Product {
  return {
    id,
    name: `Ürün ${id}`,
    description: "Test ürünü",
    price,
    categoryId: "burgerler",
    image: "",
    rating: 5,
    reviewCount: 1,
    preparationTime: "10 dk",
    isAvailable: true,
  };
}

const burger = makeProduct("burger", 200);
const pizza = makeProduct("pizza", 150);
const ucuz = makeProduct("ucuz", 100);

const ekstraSos: SelectedCustomization = {
  groupName: "Sos",
  optionName: "Trüflü Mayonez",
  price: 30,
};
const ekstraEt: SelectedCustomization = {
  groupName: "Et",
  optionName: "Ekstra Köfte",
  price: 130,
};

const store = () => useCartStore.getState();

beforeEach(() => {
  store().clearCart();
});

describe("sepete ekleme", () => {
  it("boş sepetle başlar", () => {
    expect(store().items).toHaveLength(0);
    expect(store().getSubtotal()).toBe(0);
    expect(store().getTotalItemsCount()).toBe(0);
  });

  it("varsayılan olarak 1 adet ekler", () => {
    store().addItem(burger);
    expect(store().items).toHaveLength(1);
    expect(store().items[0].quantity).toBe(1);
  });

  it("aynı ürünü tekrar ekleyince yeni satır açmaz, adedi artırır", () => {
    store().addItem(burger, 1);
    store().addItem(burger, 2);
    expect(store().items).toHaveLength(1);
    expect(store().items[0].quantity).toBe(3);
  });

  it("farklı ürünler ayrı satır olur", () => {
    store().addItem(burger);
    store().addItem(pizza);
    expect(store().items).toHaveLength(2);
  });

  it("aynı ürün farklı ekstralarla ayrı satır olur", () => {
    store().addItem(burger, 1, "", [ekstraSos]);
    store().addItem(burger, 1, "", [ekstraEt]);
    expect(store().items).toHaveLength(2);
  });

  it("ekstraların seçilme sırası satırı değiştirmez", () => {
    store().addItem(burger, 1, "", [ekstraSos, ekstraEt]);
    store().addItem(burger, 1, "", [ekstraEt, ekstraSos]);
    expect(store().items).toHaveLength(1);
    expect(store().items[0].quantity).toBe(2);
  });

  it("birim fiyat ürün fiyatı ile ekstraların toplamıdır", () => {
    store().addItem(burger, 1, "", [ekstraSos, ekstraEt]);
    expect(store().items[0].unitPrice).toBe(200 + 30 + 130);
  });

  it("sipariş notunu saklar", () => {
    store().addItem(burger, 1, "Soğansız olsun");
    expect(store().items[0].specialInstructions).toBe("Soğansız olsun");
  });
});

describe("adet değiştirme ve silme", () => {
  it("updateQuantity adedi günceller", () => {
    store().addItem(burger);
    store().updateQuantity(0, 5);
    expect(store().items[0].quantity).toBe(5);
  });

  it("adet 0 veya altına inerse satır silinir", () => {
    store().addItem(burger);
    store().updateQuantity(0, 0);
    expect(store().items).toHaveLength(0);
  });

  it("removeItem yalnızca verilen sıradaki satırı siler", () => {
    store().addItem(burger);
    store().addItem(pizza);
    store().removeItem(0);
    expect(store().items).toHaveLength(1);
    expect(store().items[0].product.id).toBe("pizza");
  });

  it("clearCart sepeti boşaltır", () => {
    store().addItem(burger);
    store().addItem(pizza);
    store().clearCart();
    expect(store().items).toHaveLength(0);
  });
});

describe("tutar hesapları", () => {
  it("ara toplam adet ile birim fiyatın çarpımlarının toplamıdır", () => {
    store().addItem(burger, 2); // 400
    store().addItem(pizza, 1); // 150
    expect(store().getSubtotal()).toBe(550);
  });

  it("ara toplam ekstraları da içerir", () => {
    store().addItem(burger, 2, "", [ekstraSos]); // (200 + 30) * 2
    expect(store().getSubtotal()).toBe(460);
  });

  it("toplam ürün adedi tüm satırları sayar", () => {
    store().addItem(burger, 2);
    store().addItem(pizza, 3);
    expect(store().getTotalItemsCount()).toBe(5);
  });

  it("boş sepette teslimat ücreti ve toplam 0'dır", () => {
    expect(store().getDeliveryFee()).toBe(0);
    expect(store().getTotal()).toBe(0);
  });

  it("ücretsiz teslimat eşiğinin altında teslimat ücreti alınır", () => {
    store().addItem(ucuz, 1); // 100
    expect(store().getDeliveryFee()).toBe(RESTAURANT_INFO.deliveryFee);
    expect(store().getTotal()).toBe(100 + RESTAURANT_INFO.deliveryFee);
  });

  it("tam eşik tutarında teslimat ücretsizdir", () => {
    const esik = RESTAURANT_INFO.freeDeliveryThreshold;
    store().addItem(makeProduct("esik", esik));
    expect(store().getDeliveryFee()).toBe(0);
    expect(store().getTotal()).toBe(esik);
  });

  it("eşiğin bir lira altında teslimat ücreti alınır", () => {
    const esik = RESTAURANT_INFO.freeDeliveryThreshold;
    store().addItem(makeProduct("esik-alti", esik - 1));
    expect(store().getDeliveryFee()).toBe(RESTAURANT_INFO.deliveryFee);
  });
});
