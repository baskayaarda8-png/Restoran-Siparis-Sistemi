import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .min(3, "Ad Soyad en az 3 karakter olmalıdır.")
    .max(50, "Ad Soyad en fazla 50 karakter olabilir."),
  phone: z
    .string()
    .min(10, "Lütfen geçerli bir telefon numarası giriniz (Örn: 0532 123 45 67).")
    .regex(
      /^[0-9+() -]+$/,
      "Telefon numarası sadece rakam ve standart karakterlerden oluşabilir."
    ),
  deliveryAddress: z
    .string()
    .min(10, "Lütfen açık teslimat adresinizi detaylı olarak yazınız (Mahalle, cadde, kapı no, daire).")
    .max(300, "Adres çok uzun."),
  orderNotes: z.string().max(200, "Sipariş notu en fazla 200 karakter olabilir.").optional(),
  paymentMethod: z.enum(
    ["cash_on_delivery", "card_on_delivery", "credit_card_online"],
    {
      required_error: "Lütfen bir ödeme yöntemi seçiniz.",
    }
  ),
  // Simulated credit card fields (optional, only relevant if paymentMethod === 'credit_card_online')
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
