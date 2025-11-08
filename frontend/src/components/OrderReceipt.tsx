import { OrderResponse } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface OrderReceiptProps {
  order: OrderResponse | null;
  open: boolean;
  onClose: () => void;
}

const OrderReceipt = ({ order, open, onClose }: OrderReceiptProps) => {
  const navigate = useNavigate();

  if (!order) return null;

  const handleContinueShopping = () => {
    onClose();
    navigate("/");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent">
            <CheckCircle className="h-6 w-6 text-accent-foreground" />
          </div>
          <DialogTitle className="text-center">Order Confirmed!</DialogTitle>
          <DialogDescription className="text-center">
            Thank you for your purchase
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm font-medium text-muted-foreground">
              Order ID
            </p>
            <p className="mt-1 font-mono text-sm">{order.orderId}</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Order Summary</h4>
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="border-t pt-2">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Button onClick={handleContinueShopping} className="w-full">
            Continue Shopping
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderReceipt;
