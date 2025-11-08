import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export interface CartItem extends Product {
  qty: number;
}

interface CartContextType {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setCartTotal: React.Dispatch<React.SetStateAction<number>>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [CartTotal, setCartTotal] = useState(0);
  const { user } = useUser();

  const addToCart = async (product) => {
    console.log("this is the previous product id", product._id);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        toast.success(`Added another ${product.name} to cart`);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.qty + 1 } : item
        );
      }
      toast.success(`${product.name} added to cart`);
      return [...prev, { ...product, quantity: 1 }];
    });
    try {
      console.log("this is the product id", product._id);
      await axios.post("http://localhost:3000/api/add-item", {
        userId: user.id,
        product_id: product._id,
        qty: 1,
      });
    } catch (error) {
      console.error("Failed to add to cart:", error);
      toast.error("Could not sync with server");
    }
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => {
      const item = prev.find((item) => item.id === productId);
      if (item) {
        toast.success(`${item.name} removed from cart`);
      }
      return prev.filter((item) => item.id !== productId);
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        setCartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
