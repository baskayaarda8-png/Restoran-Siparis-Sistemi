import { describe, expect, it } from "vitest";
import { cn, formatCurrency, generateOrderId } from "./utils";

describe("generateOrderId", () => {
  it("SIP- ile başlayan ve 5 haneli sayı içeren bir numara üretir", () => {
    for (let i = 0; i < 200; i++) {
      expect(generateOrderId()).toMatch(/^SIP-\d{5}$/);
    }
  });

  it("sayı kısmı 10000 ile 99999 arasındadır", () => {
    for (let i = 0; i < 200; i++) {
      const num = Number(generateOrderId().slice(4));
      expect(num).toBeGreaterThanOrEqual(10000);
      expect(num).toBeLessThanOrEqual(99999);
    }
  });
});

describe("formatCurrency", () => {
  it("tam sayıyı ondalıksız ve ₺ simgesiyle yazar", () => {
    const text = formatCurrency(250);
    expect(text).toContain("250");
    expect(text).toContain("₺");
    expect(text).not.toContain("TRY");
    expect(text).not.toContain(",00");
  });

  it("kuruşlu tutarı iki haneyle yazar", () => {
    expect(formatCurrency(99.5)).toContain("99,50");
  });

  it("binlik ayırıcı olarak nokta kullanır", () => {
    expect(formatCurrency(1250)).toContain("1.250");
  });
});

describe("cn", () => {
  it("sınıfları birleştirir ve yanlış değerleri atlar", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });

  it("çakışan Tailwind sınıflarında sonuncuyu tutar", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
