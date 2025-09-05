import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { Link } from "wouter";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const { addItem, isAddingItem } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await addItem({
        productId: product.id,
        quantity: 1,
        size: selectedSize || (product.sizes.length > 0 ? product.sizes[0] : undefined),
        color: selectedColor || (product.colors.length > 0 ? product.colors[0] : undefined),
      });
    } catch (error) {
      console.error("Failed to add item to cart:", error);
    }
  };

  return (
    <Card className="product-card overflow-hidden shadow-sm border border-border" data-testid={`card-product-${product.id}`}>
      <Link href={`/product/${product.id}`}>
        <div className="relative group overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="product-image w-full h-64 object-cover"
            data-testid={`img-product-${product.id}`}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="flex flex-col space-y-2 p-4" onClick={(e) => e.stopPropagation()}>
              {product.sizes.length > 1 && (
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger className="bg-white w-32" data-testid={`select-size-${product.id}`}>
                    <SelectValue placeholder="Size" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              
              {product.colors.length > 1 && (
                <Select value={selectedColor} onValueChange={setSelectedColor}>
                  <SelectTrigger className="bg-white w-32" data-testid={`select-color-${product.id}`}>
                    <SelectValue placeholder="Color" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.colors.map((color) => (
                      <SelectItem key={color} value={color}>
                        {color}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              
              <Button
                onClick={handleAddToCart}
                disabled={isAddingItem}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid={`button-add-to-cart-${product.id}`}
              >
                {isAddingItem ? "Adding..." : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </Link>
      
      <CardContent className="p-4">
        <h3 className="font-medium text-foreground mb-1" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-2" data-testid={`text-product-description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground" data-testid={`text-product-price-${product.id}`}>
            ${product.price}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-muted-foreground text-xs" data-testid={`text-product-rating-${product.id}`}>
              {product.rating}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
