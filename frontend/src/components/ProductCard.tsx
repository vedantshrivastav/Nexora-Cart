import { useState } from "react";
import { Product, useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [imageLoading, setImageLoading] = useState(true);

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {imageLoading && (
            <Skeleton className="absolute inset-0 h-full w-full" />
          )}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onLoad={() => setImageLoading(false)}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground">{product.name}</h3>
        {product.description && (
          <p className="mt-1 text-sm text-muted-foreground">
            {product.description}
          </p>
        )}
        <p>₹{Number(product.price).toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={() => addToCart(product)}
          className="w-full"
          size="default"
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export const ProductCardSkeleton = () => (
  <Card>
    <CardHeader className="p-0">
      <Skeleton className="aspect-square w-full" />
    </CardHeader>
    <CardContent className="p-4">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-full" />
      <Skeleton className="mt-2 h-6 w-20" />
    </CardContent>
    <CardFooter className="p-4 pt-0">
      <Skeleton className="h-10 w-full" />
    </CardFooter>
  </Card>
);

export default ProductCard;
