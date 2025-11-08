import axios from "axios";
import { Product } from "@/contexts/CartContext";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface CheckoutData {
  name: string;
  email: string;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
}

export interface OrderResponse {
  orderId: string;
  status: string;
  total: number;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

// Mock products for demo purposes
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Classic Sneakers",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
    description: "Comfortable everyday sneakers",
  },
  {
    id: 2,
    name: "Leather Wallet",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=600&fit=crop",
    description: "Minimalist leather bifold wallet",
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    description: "Soft organic cotton tee",
  },
  {
    id: 4,
    name: "Canvas Tote Bag",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop",
    description: "Durable everyday tote",
  },
  {
    id: 5,
    name: "Wool Beanie",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&h=600&fit=crop",
    description: "Warm merino wool beanie",
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
    description: "UV-protected polarized lenses",
  },
  {
    id: 7,
    name: "Denim Jacket",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=600&fit=crop",
    description: "Classic fit denim jacket",
  },
  {
    id: 8,
    name: "Running Shorts",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=600&fit=crop",
    description: "Lightweight athletic shorts",
  },
];

export const productsAPI = {
  getAll: async (): Promise<Product[]> => {
    try {
      const response = await api.get<Product[]>("/products");
      // Ensure we always return an array
      if (Array.isArray(response.data)) {
        return response.data;
      }
      console.log("API response is not an array, using mock data");
      return mockProducts;
    } catch (error) {
      console.log("API call failed, using mock products data");
      return mockProducts;
    }
  },
};

export const checkoutAPI = {
  processOrder: async (data: CheckoutData): Promise<OrderResponse> => {
    try {
      const response = await api.post<OrderResponse>("/checkout", data);
      return response.data;
    } catch (error) {
      console.log("Using mock checkout response");
      // Mock successful order
      return {
        orderId: `ORD-${Date.now()}`,
        status: "confirmed",
        total: data.total,
        items: data.items,
      };
    }
  },
};

export default api;
