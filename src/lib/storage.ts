import { Order, OrderStatus } from "@/types";

const ORDERS_STORAGE_KEY = "bvc_orders_storage";

/**
 * Storage Abstraction Layer
 * Allows switching to real REST/GraphQL APIs seamlessly in future phases.
 */
export const orderService = {
  /**
   * Save a new order to storage
   */
  async createOrder(order: Order): Promise<Order> {
    if (typeof window === "undefined") return order;
    try {
      const existing = await orderService.getAllOrders();
      const updated = [order, ...existing.filter((o) => o.id !== order.id)];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
      return order;
    } catch (error) {
      console.error("Sipariş kaydedilirken hata oluştu:", error);
      return order;
    }
  },

  /**
   * Get an order by unique order ID (e.g. SIP-84920)
   */
  async getOrderById(orderId: string): Promise<Order | null> {
    if (typeof window === "undefined") return null;
    try {
      const orders = await orderService.getAllOrders();
      const match = orders.find((o) => o.id.toLowerCase() === orderId.toLowerCase());
      return match || null;
    } catch (error) {
      console.error("Sipariş okunurken hata oluştu:", error);
      return null;
    }
  },

  /**
   * Get all stored orders
   */
  async getAllOrders(): Promise<Order[]> {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as Order[];
    } catch (error) {
      console.error("Siparişler getirilirken hata oluştu:", error);
      return [];
    }
  },

  /**
   * Update status of an existing order (used for the mock timeline simulation)
   */
  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order | null> {
    if (typeof window === "undefined") return null;
    try {
      const orders = await orderService.getAllOrders();
      const index = orders.findIndex((o) => o.id.toLowerCase() === orderId.toLowerCase());
      if (index === -1) return null;

      orders[index].status = status;
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
      return orders[index];
    } catch (error) {
      console.error("Sipariş durumu güncellenirken hata:", error);
      return null;
    }
  },
};
