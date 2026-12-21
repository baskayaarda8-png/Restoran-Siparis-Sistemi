"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Clock, Minus, Plus, ShoppingBag, AlertCircle, Sparkles, Check } from "lucide-react";
import { Product, SelectedCustomization } from "@/types";
import { Modal } from "@/components/shared/Modal";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [selectedExtras, setSelectedExtras] = useState<SelectedCustomization[]>([]);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSpecialInstructions("");
      setSelectedExtras([]);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const toggleOption = (groupName: string, optionName: string, price: number) => {
    setSelectedExtras((prev) => {
      const exists = prev.some(
        (item) => item.groupName === groupName && item.optionName === optionName
      );
      if (exists) {
        return prev.filter(
          (item) => !(item.groupName === groupName && item.optionName === optionName)
        );
      } else {
        return [...prev, { groupName, optionName, price }];
      }
    });
  };

  const isOptionSelected = (groupName: string, optionName: string) => {
    return selectedExtras.some(
      (item) => item.groupName === groupName && item.optionName === optionName
    );
  };

  const extrasTotal = selectedExtras.reduce((sum, c) => sum + c.price, 0);
  const unitPrice = product.price + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    if (!product.isAvailable) return;
    addItem(product, quantity, specialInstructions.trim(), selectedExtras);

    const extrasDesc = selectedExtras.length > 0
      ? `Ekstralar: ${selectedExtras.map((e) => e.optionName).join(", ")}`
      : undefined;

    toast.success(`${quantity} adet ${product.name} sepete eklendi!`, {
      description: extrasDesc || (specialInstructions ? "Özel şef notunuz eklendi." : undefined),
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="flex flex-col gap-5 max-h-[85vh] overflow-y-auto pr-1">
        {/* Large Product Image Showcase */}
        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100 shadow-inner shrink-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover object-center"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.tags?.map((tag) => (
              <Badge key={tag} variant="primary" size="md" className="bg-white/95 backdrop-blur text-neutral-900 border-neutral-200 shadow-sm font-bold">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="absolute bottom-3 left-3 bg-neutral-950/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Hazırlanma: {product.preparationTime}</span>
          </div>
        </div>

        {/* Product Details Header */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-neutral-950">{product.name}</h2>
              <div className="flex items-center gap-3 text-xs text-neutral-500 mt-1">
                <span className="flex items-center gap-1 font-bold text-neutral-900">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="font-normal text-neutral-400">({product.reviewCount} değerlendirme)</span>
                </span>
                {product.calories && <span>• {product.calories} kcal</span>}
                {product.isAvailable ? (
                  <span className="text-emerald-600 font-bold">• Stokta Mevcut</span>
                ) : (
                  <span className="text-red-500 font-bold">• Tükendi</span>
                )}
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-orange-600">
                {formatCurrency(unitPrice)}
              </span>
              {product.originalPrice && extrasTotal === 0 && (
                <p className="text-xs text-neutral-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </p>
              )}
            </div>
          </div>

          <p className="text-sm text-neutral-600 leading-relaxed pt-1">
            {product.description}
          </p>
        </div>

        {/* Product Customizations (Ekstra Et & Ekstra Sos Seçenekleri) */}
        {product.customizations && product.customizations.length > 0 && (
          <div className="space-y-4 pt-1">
            {product.customizations.map((group) => (
              <div
                key={group.id}
                className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                    <span>{group.name}</span>
                  </h4>
                  <span className="text-[11px] text-orange-700 font-semibold">İsteğe Bağlı</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.options.map((option) => {
                    const isSelected = isOptionSelected(group.name, option.name);
                    return (
                      <div
                        key={option.id}
                        onClick={() => toggleOption(group.name, option.name, option.price)}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer select-none ${
                          isSelected
                            ? "bg-white border-orange-500 shadow-xs ring-1 ring-orange-400/50"
                            : "bg-white/80 border-neutral-200 hover:border-neutral-300"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-4 h-4 rounded-md flex items-center justify-center border transition-colors ${
                              isSelected
                                ? "bg-orange-600 border-orange-600 text-white"
                                : "border-neutral-300 bg-neutral-50"
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-bold text-neutral-800">
                            {option.name}
                          </span>
                        </div>
                        <span className="text-xs font-black text-orange-600">
                          +{formatCurrency(option.price)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Ingredients & Allergens */}
        {product.ingredients && product.ingredients.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-neutral-100/70 border border-neutral-200/70">
            <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Gurme İçindekiler</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {product.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="text-xs font-medium px-2.5 py-1 rounded-xl bg-white text-neutral-800 border border-neutral-200/80 shadow-2xs"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.allergens && product.allergens.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-amber-900 bg-amber-50 px-3.5 py-2.5 rounded-2xl border border-amber-200">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Alerjen Uyarısı: {product.allergens.join(", ")} içerir.</span>
          </div>
        )}

        {/* Special Instructions Note */}
        <div>
          <label htmlFor="instructions" className="block text-xs font-bold text-neutral-800 mb-1.5">
            Afiyetle Şefine Özel Not (İsteğe Bağlı)
          </label>
          <input
            id="instructions"
            type="text"
            placeholder="Örn: Wasabi ayrı olsun, sosu bol olsun, ekmek kızarmış olsun..."
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all placeholder:text-neutral-400 bg-neutral-50/50"
          />
        </div>

        {/* Quantity and Add to Cart Action Bar */}
        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-4 sticky bottom-0 bg-white py-2">
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-neutral-100 p-1.5 rounded-2xl">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1 || !product.isAvailable}
              className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center text-neutral-700 hover:text-orange-600 hover:bg-neutral-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Adedi Azalt"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center font-black text-neutral-900 text-base">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              disabled={!product.isAvailable}
              className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center text-neutral-700 hover:text-orange-600 hover:bg-neutral-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Adedi Artır"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            disabled={!product.isAvailable}
            size="lg"
            className="flex-1 justify-between px-6 shadow-xl shadow-orange-500/25"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-200" />
              <span>Sepete Ekle</span>
            </span>
            <span className="font-black text-white/95">
              {formatCurrency(totalPrice)}
            </span>
          </Button>
        </div>
      </div>
    </Modal>
  );
}
