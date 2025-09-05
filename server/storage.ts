import { type Product, type InsertProduct, type CartItem, type InsertCartItem, type CartItemWithProduct, type User, type InsertUser, type SafeUser } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Users
  createUser(user: InsertUser): Promise<SafeUser>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: string): Promise<SafeUser | undefined>;
  verifyPassword(email: string, password: string): Promise<SafeUser | null>;
  
  // Cart
  getCartItems(sessionId?: string, userId?: string): Promise<CartItemWithProduct[]>;
  addCartItem(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: string): Promise<boolean>;
  clearCart(sessionId?: string, userId?: string): Promise<boolean>;
  mergeSessionCartToUser(sessionId: string, userId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private users: Map<string, User>;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.users = new Map();
    
    // Initialize with sample products
    this.initializeProducts();
  }

  private async initializeProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Classic Blazer",
        description: "Professional elegance meets modern style in this timeless blazer.",
        price: "129.99",
        category: "women",
        images: ["https://images.unsplash.com/photo-1594633313593-bab3825d0caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Navy", "Charcoal"],
        stock: 25,
        rating: "4.8",
        featured: 1
      },
      {
        name: "Casual Shirt",
        description: "Effortless style for the modern man.",
        price: "79.99",
        category: "men",
        images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["White", "Blue", "Light Gray"],
        stock: 30,
        rating: "4.6"
      },
      {
        name: "Designer Handbag",
        description: "Luxury craftsmanship meets contemporary design.",
        price: "249.99",
        category: "accessories",
        images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Tan"],
        stock: 15,
        rating: "4.9",
        featured: 1
      },
      {
        name: "Evening Dress",
        description: "Sophisticated charm for special occasions.",
        price: "189.99",
        category: "women",
        images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Navy", "Burgundy"],
        stock: 20,
        rating: "4.7"
      },
      {
        name: "Luxury Watch",
        description: "Timeless precision and elegant design.",
        price: "399.99",
        category: "accessories",
        images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["One Size"],
        colors: ["Silver", "Gold", "Rose Gold"],
        stock: 10,
        rating: "4.8"
      },
      {
        name: "Formal Suit",
        description: "Executive presence with modern tailoring.",
        price: "299.99",
        category: "men",
        images: ["https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Charcoal", "Navy", "Black"],
        stock: 18,
        rating: "4.9",
        featured: 1
      },
      {
        name: "Designer Sunglasses",
        description: "Urban sophistication with UV protection.",
        price: "149.99",
        category: "accessories",
        images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["One Size"],
        colors: ["Black", "Tortoiseshell", "Gold"],
        stock: 22,
        rating: "4.5"
      },
      {
        name: "Trendy Jacket",
        description: "Modern edge meets everyday comfort.",
        price: "159.99",
        category: "women",
        images: ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800"],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Olive", "Camel"],
        stock: 28,
        rating: "4.6"
      }
    ];

    for (const product of sampleProducts) {
      await this.createProduct(product);
    }
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(
      (product) => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery)
    );
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.featured === 1
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      sizes: insertProduct.sizes as string[],
      colors: insertProduct.colors as string[],
        stock: insertProduct.stock ?? 0 ,
      images: insertProduct.images as string[],
      featured: insertProduct.featured || 0,
      rating: insertProduct.rating || '0.0'
    };
    this.products.set(id, product);
    return product;
  }

  // User authentication methods
  async createUser(insertUser: InsertUser): Promise<SafeUser> {
    const existingUser = await this.getUserByEmail(insertUser.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      password: hashedPassword,
      createdAt: new Date(),
    };
    
    this.users.set(id, user);
    
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserById(id: string): Promise<SafeUser | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async verifyPassword(email: string, password: string): Promise<SafeUser | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;
    
    const { password: _, ...safeUser } = user;
    return safeUser;
  }

  async getCartItems(sessionId?: string, userId?: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(
      (item) => {
        if (userId) {
          return item.userId === userId;
        }
        return item.sessionId === sessionId;
      }
    );
    
    const itemsWithProducts: CartItemWithProduct[] = [];
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addCartItem(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists with same product, size, color
    const existingItem = Array.from(this.cartItems.values()).find(
      (item) => {
        if (insertCartItem.userId) {
          return item.userId === insertCartItem.userId &&
                 item.productId === insertCartItem.productId &&
                 item.size === insertCartItem.size &&
                 item.color === insertCartItem.color;
        } else {
          return item.sessionId === insertCartItem.sessionId &&
                 item.productId === insertCartItem.productId &&
                 item.size === insertCartItem.size &&
                 item.color === insertCartItem.color;
        }
      }
    );

    if (existingItem) {
      // Update quantity of existing item
      existingItem.quantity += (insertCartItem.quantity || 1);
      return existingItem;
    } else {
      // Create new cart item
      const id = randomUUID();
      const cartItem: CartItem = {
        ...insertCartItem,
        id,
        quantity: insertCartItem.quantity || 1,
        size: insertCartItem.size || null,
        color: insertCartItem.color || null,
        sessionId: insertCartItem.sessionId || null,
        userId: insertCartItem.userId || null
      };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      return item;
    }
    return undefined;
  }

  async removeCartItem(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId?: string, userId?: string): Promise<boolean> {
    const items = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => {
        if (userId) {
          return item.userId === userId;
        }
        return item.sessionId === sessionId;
      }
    );
    
    for (const [id, _] of items) {
      this.cartItems.delete(id);
    }
    
    return true;
  }

  async mergeSessionCartToUser(sessionId: string, userId: string): Promise<boolean> {
    const sessionItems = Array.from(this.cartItems.values()).filter(
      (item) => item.sessionId === sessionId
    );

    for (const sessionItem of sessionItems) {
      // Try to add the session item to the user's cart
      await this.addCartItem({
        userId,
        productId: sessionItem.productId,
        quantity: sessionItem.quantity,
        size: sessionItem.size,
        color: sessionItem.color
      });
    }

    // Clear the session cart
    await this.clearCart(sessionId);
    
    return true;
  }
}

export const storage = new MemStorage();
