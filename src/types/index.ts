export type CategoryId =
  | "kahvalti"
  | "ara-sicaklar"
  | "burgerler"
  | "pizzalar"
  | "makarnalar"
  | "kebaplar"
  | "durumler"
  | "ana-yemekler"
  | "sushi-asya"
  | "salatalar"
  | "tatlilar"
  | "icecekler"
  | "kokteyller"
  | "kahveler";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  iconName: string;
  image: string;
  itemCount?: number;
}

export type FoodTag = "Popüler" | "Şefin Seçimi" | "Acılı" | "Vejetaryen" | "Yeni";

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  type?: "checkbox" | "radio";
  options: CustomizationOption[];
}

export interface SelectedCustomization {
  groupName: string;
  optionName: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  categoryId: CategoryId;
  image: string;
  rating: number;
  reviewCount: number;
  preparationTime: string; // e.g. "20-25 dk"
  calories?: number;
  isAvailable: boolean;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  tags?: FoodTag[];
  ingredients?: string[];
  allergens?: string[];
  customizations?: CustomizationGroup[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  specialInstructions?: string;
  selectedCustomizations?: SelectedCustomization[];
  unitPrice?: number; // base price + extras
}

export interface Customer {
  fullName: string;
  phone: string;
  deliveryAddress: string;
  orderNotes?: string;
}

export type PaymentMethod = "cash_on_delivery" | "card_on_delivery" | "credit_card_online";

export type OrderStatus =
  | "Sipariş Alındı"
  | "Hazırlanıyor"
  | "Yola Çıktı"
  | "Teslim Edildi";

export interface OrderStatusStep {
  status: OrderStatus;
  label: string;
  description: string;
  timestamp?: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface Order {
  id: string; // e.g. "SIP-84920"
  createdAt: string;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  estimatedDeliveryTime: string; // e.g. "30-45 dk"
}
