import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/hooks/use-cart";
import { useCartContext } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { UserMenu } from "@/components/account/user-menu";
import { AuthDialog } from "@/components/auth/auth-dialog";

const categories = [
  { label: "All", value: "all" },
  { label: "Women", value: "women" },
  { label: "Men", value: "men" },
  { label: "Accessories", value: "accessories" },
];

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

export function Header({ onSearch, onCategoryChange, selectedCategory }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const { totalItems } = useCart();
  const { setIsOpen } = useCartContext();
  const { user } = useAuth();
  const [location] = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <h1 className="text-2xl font-bold text-foreground">YB Collection</h1>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => onCategoryChange(category.value)}
                className={`transition-colors ${
                  selectedCategory === category.value
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-primary"
                }`}
                data-testid={`button-category-${category.value}`}
              >
                {category.label}
              </button>
            ))}
          </nav>
          
          {/* Search, Auth, and Cart */}
          <div className="flex items-center space-x-4">
            {/* Desktop Search */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center bg-muted rounded-lg px-3 py-2">
              <Search className="text-muted-foreground mr-2 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-48 p-0 h-auto focus-visible:ring-0"
                data-testid="input-search"
              />
            </form>
            
            {/* Mobile Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            {/* Authentication */}
            {user ? (
              <UserMenu />
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
                onClick={() => setIsAuthDialogOpen(true)}
                data-testid="button-login"
              >
                <User className="h-5 w-5" />
              </Button>
            )}
            
            {/* Cart Button */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsOpen(true)}
              data-testid="button-cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span 
                  className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  data-testid="text-cart-count"
                >
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-muted rounded-lg px-3 py-2 mb-4">
              <Search className="text-muted-foreground mr-2 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-sm flex-1 p-0 h-auto focus-visible:ring-0"
                data-testid="input-search-mobile"
              />
            </form>
            
            {/* Mobile Navigation */}
            <nav className="flex flex-col space-y-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => {
                    onCategoryChange(category.value);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 transition-colors ${
                    selectedCategory === category.value
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  }`}
                  data-testid={`button-category-mobile-${category.value}`}
                >
                  {category.label}
                </button>
              ))}
            </nav>
            
            {/* Mobile Auth */}
            {!user && (
              <div className="pt-4 border-t border-border">
                <Button
                  onClick={() => {
                    setIsAuthDialogOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full"
                  data-testid="button-mobile-login"
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              </div>
            )}
          </div>
        )}
        
        {/* Auth Dialog */}
        <AuthDialog 
          isOpen={isAuthDialogOpen} 
          onClose={() => setIsAuthDialogOpen(false)} 
        />
      </div>
    </header>
  );
}
