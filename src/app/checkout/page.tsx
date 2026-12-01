"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCartStore } from "@/store/useCartStore";
import { useMounted } from "@/lib/useMounted";
import { orderService } from "@/lib/storage";
import { generateOrderId } from "@/lib/utils";
import { checkoutSchema, CheckoutFormValues } from "@/components/checkout/checkoutSchema";
import { PaymentSelector } from "@/components/checkout/PaymentSelector";
import { CheckoutOrderSummary } from "@/components/checkout/OrderSummary";
import { Button } from "@/components/shared/Button";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { ShoppingBag, User, Phone, MapPin, FileText, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Order } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const mounted = useMounted();

  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getTotal = useCartStore((state) => state.getTotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      deliveryAddress: "",
      orderNotes: "",
      paymentMethod: "card_on_delivery",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
    },
  });

  if (!mounted) {
    return (
      <div className="py-20 bg-brandBg min-h-screen">
        <LoadingState message="Ödeme ekranı yükleniyor..." />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 bg-brandBg min-h-screen">
        <EmptyState
          icon={ShoppingBag}
          title="Sepetiniz Boş"
          description="Sipariş oluşturabilmek için önce menümüzden lezzetli ürünler seçmelisiniz."
          actionText="Menüye Git"
          actionHref="/menu"
        />
      </div>
    );
  }

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getTotal();

  const onSubmit = async (values: CheckoutFormValues) => {
    setIsSubmitting(true);
    try {
      const orderId = generateOrderId();
      const newOrder: Order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: {
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          deliveryAddress: values.deliveryAddress.trim(),
          orderNotes: values.orderNotes?.trim() || "",
        },
        items: [...items],
        subtotal,
        deliveryFee,
        discount: 0,
        total,
        paymentMethod: values.paymentMethod,
        status: "Sipariş Alındı",
        estimatedDeliveryTime: "30-45 Dakika",
      };

      // Save to storage abstraction
      await orderService.createOrder(newOrder);

      // Clear the Zustand cart
      clearCart();

      toast.success("Siparişiniz başarıyla alındı!", {
        description: `Sipariş Numaranız: ${orderId}`,
        duration: 3500,
      });

      // Redirect to Order Success Page
      router.push(`/order-success/${orderId}`);
    } catch (error) {
      console.error("Sipariş oluşturma hatası:", error);
      toast.error("Sipariş kaydedilirken bir hata oluştu. Lütfen tekrar deneyiniz.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-10 sm:py-16 bg-brandBg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-orange-200/50">
          <div>
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
              <CheckCircle className="w-4 h-4" />
              <span>Güvenli Sipariş Tamamlama</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Teslimat & Ödeme Bilgileri
            </h1>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-700 hover:text-primary transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sepete Geri Dön</span>
          </Link>
        </div>

        {/* Checkout Grid: Form on Left, Summary on Right */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Fields */}
            <div className="lg:col-span-7 space-y-6">
              {/* Customer Info Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-5">
                <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2 border-b border-neutral-100 pb-3">
                  <User className="w-5 h-5 text-primary" />
                  <span>Kişisel Bilgiler & İletişim</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700">
                      Adınız Soyadınız <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Örn: Ahmet Yılmaz"
                        {...register("fullName")}
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-neutral-50/70 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-xs text-red-500 font-medium">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-700">
                      Telefon Numarası <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="0532 123 45 67"
                        {...register("phone")}
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-neutral-50/70 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-500 font-medium">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-neutral-700">
                    Açık Teslimat Adresi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    <textarea
                      rows={3}
                      placeholder="Bağlıca Mah. sokak, site / bina adı, kat ve daire numarasını belirtiniz..."
                      {...register("deliveryAddress")}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-neutral-50/70 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                    />
                  </div>
                  {errors.deliveryAddress && (
                    <p className="text-xs text-red-500 font-medium">
                      {errors.deliveryAddress.message}
                    </p>
                  )}
                </div>

                {/* Order Notes */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-neutral-700">
                    Kuryeye / Restorana Sipariş Notu (İsteğe Bağlı)
                  </label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    <textarea
                      rows={2}
                      placeholder="Örn: Zili çalmayın bebek uyuyor, kapıya bırakın..."
                      {...register("orderNotes")}
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-neutral-50/70 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                    />
                  </div>
                  {errors.orderNotes && (
                    <p className="text-xs text-red-500 font-medium">
                      {errors.orderNotes.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-100 shadow-card space-y-4">
                <h3 className="text-lg font-black text-neutral-900 border-b border-neutral-100 pb-3">
                  Ödeme Yöntemi Tercihi
                </h3>

                <Controller
                  name="paymentMethod"
                  control={control}
                  render={({ field }) => (
                    <PaymentSelector
                      selected={field.value}
                      onChange={(method) => field.onChange(method)}
                      error={errors.paymentMethod?.message}
                      cardNumber={cardData.cardNumber}
                      cardExpiry={cardData.cardExpiry}
                      cardCvv={cardData.cardCvv}
                      onCardChange={(fieldName, val) => {
                        setCardData((prev) => ({ ...prev, [fieldName]: val }));
                        setValue(fieldName as any, val);
                      }}
                    />
                  )}
                />
              </div>
            </div>

            {/* Order Summary & Submit Button on Right */}
            <div className="lg:col-span-5 space-y-6 sticky top-24">
              <CheckoutOrderSummary
                items={items}
                subtotal={subtotal}
                deliveryFee={deliveryFee}
                total={total}
              />

              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                className="w-full text-base font-bold shadow-xl shadow-primary/30 py-4 h-auto"
              >
                <span>Siparişi Onayla & Gönder</span>
              </Button>

              <p className="text-center text-[11px] text-neutral-500">
                "Siparişi Onayla" butonuna tıklayarak siparişinizin hemen mutfağa iletilmesini onaylamış olursunuz.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
