import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  RedirectToSignIn,
} from "@clerk/clerk-react";
const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-foreground">Shop</span>
          </div>
          <div className="flex items-center gap-3">
            <SignInButton mode="redirect" forceRedirectUrl="/products">
              <Button variant="ghost">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="redirect" forceRedirectUrl="/products">
              <Button>Sign Up</Button>
            </SignUpButton>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold text-foreground">
            Welcome to Shop
          </h1>
          <p className="text-xl text-muted-foreground">
            Discover our curated collection of essentials. Sign in to start
            shopping.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Quality Products</h3>
            <p className="text-sm text-muted-foreground">
              Carefully selected items for your everyday needs
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Fast Delivery</h3>
            <p className="text-sm text-muted-foreground">
              Get your orders delivered quickly and safely
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Easy Returns</h3>
            <p className="text-sm text-muted-foreground">
              Hassle-free returns within 30 days of purchase
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
