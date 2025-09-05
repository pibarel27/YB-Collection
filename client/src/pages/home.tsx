import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ProductGrid } from "@/components/product-grid";
import { Footer } from "@/components/footer";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const productGridRef = useRef<HTMLDivElement>(null);

  // Handle URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const featured = urlParams.get('featured');
    
    if (category) {
      setSelectedCategory(category);
    } else if (featured === 'true') {
      setSelectedCategory('featured');
    }
  }, []);

  const handleShopNowClick = () => {
    if (productGridRef.current) {
      productGridRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery(""); // Clear search when changing category
    
    // Update URL without page reload
    const url = new URL(window.location.href);
    if (category === 'all') {
      url.searchParams.delete('category');
      url.searchParams.delete('featured');
    } else if (category === 'featured') {
      url.searchParams.delete('category');
      url.searchParams.set('featured', 'true');
    } else {
      url.searchParams.set('category', category);
      url.searchParams.delete('featured');
    }
    window.history.pushState({}, '', url.toString());
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      setSelectedCategory("all"); // Reset category when searching
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />
      
      <HeroSection onShopNowClick={handleShopNowClick} />
      
      <div ref={productGridRef}>
        <ProductGrid
          category={selectedCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>
      
      <Footer />
    </div>
  );
}
