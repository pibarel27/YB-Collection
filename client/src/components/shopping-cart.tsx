import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useCartContext } from "@/context/cart-context";

export function ShoppingCart() {
  const { cartItems, totalPrice, updateItem, removeItem, clearCart, isUpdatingItem, isRemovingItem } = useCart();
  const { isOpen, setIsOpen } = useCartContext();

  const handleQuantityChange = async (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await updateItem({ id, quantity: newQuantity });
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const handleRemoveItem = async (id: string) => {
    try {
      await removeItem(id);
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const handleCheckout = () => {
    alert("Checkout functionality would be implemented here with payment processing");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" data-testid="cart-overlay">
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={() => setIsOpen(false)}
        data-testid="cart-backdrop"
      />
      <div className={`cart-slide absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-xl ${isOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full">
          {/* Cart Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground" data-testid="text-cart-title">
              Shopping Cart
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              data-testid="button-cart-close"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6" data-testid="cart-items">
            {cartItems.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground" data-testid="text-cart-empty">
                  Your cart is empty
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 bg-accent rounded-lg"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground" data-testid={`text-cart-item-name-${item.id}`}>
                        {item.product.name}
                      </h4>
                      {item.size && (
                        <p className="text-muted-foreground text-sm" data-testid={`text-cart-item-size-${item.id}`}>
                          Size: {item.size}
                        </p>
                      )}
                      {item.color && (
                        <p className="text-muted-foreground text-sm" data-testid={`text-cart-item-color-${item.id}`}>
                          Color: {item.color}
                        </p>
                      )}
                      <div className="flex items-center space-x-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1 || isUpdatingItem}
                          data-testid={`button-decrease-quantity-${item.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium min-w-[2rem] text-center" data-testid={`text-cart-item-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          disabled={isUpdatingItem}
                          data-testid={`button-increase-quantity-${item.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="text-foreground font-medium mt-1" data-testid={`text-cart-item-price-${item.id}`}>
                        ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={isRemovingItem}
                      className="text-destructive hover:text-destructive/80"
                      data-testid={`button-remove-item-${item.id}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-foreground">Total:</span>
                <span className="text-xl font-bold text-foreground" data-testid="text-cart-total">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => clearCart()}
                  className="flex-1"
                  data-testid="button-clear-cart"
                >
                  Clear Cart
                </Button>
                <Button
                  onClick={handleCheckout}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-checkout"
                >
                  Checkout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
