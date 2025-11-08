import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import CartItem from "@/components/CartItem";
import Navbar from "@/components/Navbar";
import { ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import axios from "axios";
import { getSessionId } from "@/components/session";
import { useUser } from "@clerk/clerk-react";
const Cart = () => {
  const { user } = useUser();
  const { cart, setCart, cartTotal, setCartTotal } = useCart();
  useEffect(() => {
    console.log("HI");
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/items", {
          params: { userId: user.id },
        });
        const items = res.data.items.map((item) => ({
          id: item._id,
          name: item.product_id.name,
          price: Number(item.product_id.price),
          image: item.product_id.image,
          description: item.product_id.description,
          qty: item.qty,
        }));
        setCart(items);
        setCartTotal(res.data.total_price);
        console.log(items);
      } catch (e) {
        console.error("Error fetching the cart items", e);
      }
    };
    fetchCart();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-foreground">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <ShoppingBag className="h-16 w-16 text-muted-foreground" />
            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground">
                Your cart is empty
              </h2>
              <p className="mt-2 text-muted-foreground">
                Start adding items to your cart
              </p>
            </div>
            <Button asChild className="mt-4">
              <Link to="/">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Cart Items</CardTitle>
                </CardHeader>
                <CardContent>
                  {cart.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-medium">Free</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <Button asChild className="w-full" size="lg">
                    <Link to="/checkout">Proceed to Checkout</Link>
                  </Button>

                  <Button asChild variant="outline" className="w-full">
                    <Link to="/">Continue Shopping</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
