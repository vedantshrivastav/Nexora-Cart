import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { cartCount } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-foreground">
            Shop
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                isActive("/")
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              Products
            </Link>
            <Link
              to="/cart"
              className={cn(
                "relative flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground",
                isActive("/cart")
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              <ShoppingCart className="h-5 w-5" />
              Cart
              {cartCount > 0 && (
                <Badge
                  variant="secondary"
                  className="absolute -right-3 -top-2 h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs"
                >
                  {cartCount}
                </Badge>
              )}
            </Link>
            <Link
              to="/checkout"
              className={cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                isActive("/checkout")
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
