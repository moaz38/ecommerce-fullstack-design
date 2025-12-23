import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext(null);

// --- 35 PRODUCTS DATA (SINGLE SOURCE OF TRUTH) ---
// Ye wohi list hai jo humne pehle final ki thi
export const PRODUCTS = [
  // --- TECH & ELECTRONICS ---
  { id: 1, title: "iPhone 14 Pro Max", category: "Smartphones", price: 1299, image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 120, description: "Latest Apple iPhone with dynamic island and pro camera system.", isNew: true },
  { id: 2, title: "MacBook Air M2", category: "Electronics", price: 1199, image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=300", rating: 4.9, reviews: 85, description: "Supercharged by M2 chip, incredibly thin and light.", isNew: false },
  { id: 3, title: "Samsung Galaxy S23 Ultra", category: "Smartphones", price: 1199, image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 200, description: "The ultimate Android experience with S-Pen support.", isNew: true },
  { id: 4, title: "Sony WH-1000XM5", category: "Modern tech", price: 349, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 300, description: "Industry leading noise canceling headphones.", isNew: false },
  { id: 5, title: "iPad Pro 12.9", category: "Electronics", price: 1099, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=300", rating: 4.9, reviews: 150, description: "The ultimate iPad experience with M2 chip.", isNew: true },
  { id: 6, title: "Apple Watch Series 8", category: "Mobile accessory", price: 399, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=300", rating: 4.6, reviews: 90, description: "Advanced health sensors and fitness tracking.", isNew: true },
  { id: 7, title: "Gaming Laptop ROG", category: "Electronics", price: 1499, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 45, description: "High performance gaming laptop with RTX graphics.", isNew: false },
  { id: 8, title: "Wireless Earbuds Pro", category: "Mobile accessory", price: 199, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=300", rating: 4.5, reviews: 120, description: "Crystal clear sound with active noise cancellation.", isNew: true },
  { id: 9, title: "Canon DSLR Camera", category: "Electronics", price: 850, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 60, description: "Capture stunning photos with high resolution sensor.", isNew: false },
  { id: 10, title: "4K Drone Camera", category: "Modern tech", price: 799, image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 35, description: "Professional drone for aerial photography.", isNew: true },

  // --- HOME & INTERIORS ---
  { id: 11, title: "Modern Sofa Set", category: "Home interiors", price: 899, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=300", rating: 4.6, reviews: 45, description: "Comfortable 3-seater sofa in grey fabric.", isNew: true },
  { id: 12, title: "White Sneakers", category: "Clothes and wear", price: 85, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 95, description: "Stylish white casual sneakers.", isNew: true },
  { id: 13, title: "Baseball Cap", category: "Clothes and wear", price: 20, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=300", rating: 4.4, reviews: 150, description: "Classic blue baseball cap, adjustable size.", isNew: true },
  { id: 14, title: "Office Chair Ergonomic", category: "Home interiors", price: 199, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=300", rating: 4.5, reviews: 110, description: "Comfortable office chair with lumbar support.", isNew: false },
  { id: 15, title: "Portable Power Bank", category: "Mobile accessory", price: 45, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 200, description: "Fast charging 20000mAh power bank.", isNew: false },
  { id: 16, title: "Black Wrist Watch", category: "Clothes and wear", price: 199, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=300", rating: 4.9, reviews: 75, description: "Minimalist black luxury watch.", isNew: false },

  // --- CLOTHES & WEAR ---
  { id: 17, title: "Travel Backpack Yellow", category: "Sports and outdoor", price: 95, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 130, description: "Waterproof travel backpack with laptop compartment.", isNew: true },
  { id: 18, title: "Casual Denim Jeans", category: "Clothes and wear", price: 60, image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&q=80&w=300", rating: 4.4, reviews: 100, description: "Classic blue denim jeans, slim fit.", isNew: false },
  { id: 19, title: "Cotton T-Shirt White", category: "Clothes and wear", price: 25, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=300", rating: 4.5, reviews: 200, description: "100% Cotton soft t-shirt.", isNew: false },
  { id: 20, title: "Running Shoes Nike", category: "Clothes and wear", price: 120, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 150, description: "Lightweight running shoes for athletes.", isNew: true },
  { id: 21, title: "Summer Floral Dress", category: "Clothes and wear", price: 45, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=300", rating: 4.6, reviews: 80, description: "Beautiful floral dress for summer season.", isNew: true },
  { id: 22, title: "Classic Wrist Watch", category: "Clothes and wear", price: 180, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 55, description: "Elegant analog watch with leather strap.", isNew: false },
  { id: 23, title: "Hoodie Grey", category: "Clothes and wear", price: 55, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=300", rating: 4.3, reviews: 90, description: "Warm and cozy grey hoodie.", isNew: false },

  // --- SPORTS & OUTDOOR ---
  { id: 24, title: "Camping Tent 4-Person", category: "Sports and outdoor", price: 120, image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=300", rating: 4.6, reviews: 40, description: "Waterproof camping tent for family trips.", isNew: true },
  { id: 25, title: "Yoga Mat Professional", category: "Sports and outdoor", price: 30, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=300", rating: 4.5, reviews: 120, description: "Non-slip yoga mat for exercise.", isNew: false },
  { id: 26, title: "Hiking Backpack 40L", category: "Sports and outdoor", price: 85, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 60, description: "Durable backpack for hiking and travel.", isNew: true },
  { id: 27, title: "Acoustic Guitar", category: "Sports and outdoor", price: 250, image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?auto=format&fit=crop&q=80&w=300", rating: 4.9, reviews: 40, description: "High quality wooden acoustic guitar.", isNew: false },
  { id: 28, title: "Football Size 5", category: "Sports and outdoor", price: 25, image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&q=80&w=300", rating: 4.5, reviews: 80, description: "Standard size football for training.", isNew: false },
  { id: 29, title: "Stylish Sunglasses", category: "Clothes and wear", price: 55, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=300", rating: 4.6, reviews: 120, description: "UV protection sunglasses with modern frame.", isNew: false },

  // --- MORE MIXED ITEMS ---
  { id: 30, title: "Leather Hiking Boots", category: "Clothes and wear", price: 140, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 60, description: "Durable leather boots for outdoor trekking.", isNew: true },
  { id: 31, title: "Bluetooth Speaker", category: "Electronics", price: 60, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=300", rating: 4.4, reviews: 150, description: "Portable speaker with deep bass.", isNew: false },
  { id: 32, title: "Indoor Succulent Plant", category: "Home interiors", price: 25, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=300", rating: 4.9, reviews: 200, description: "Beautiful small plant for desk decoration.", isNew: true },
  { id: 33, title: "Retro Polaroid Camera", category: "Modern tech", price: 120, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=300", rating: 4.7, reviews: 85, description: "Instant camera for vintage style photos.", isNew: false },
  { id: 34, title: "Gaming Headset", category: "Electronics", price: 89, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 150, description: "Wireless gaming headset with surround sound.", isNew: true },
  { id: 35, title: "Dumbbells Set", category: "Sports and outdoor", price: 50, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=300", rating: 4.8, reviews: 90, description: "Set of 2 dumbbells for home workout.", isNew: true }
];

// Default cart state
const getDefaultCart = () => {
  let cart = {};
  for (let i = 1; i < PRODUCTS.length + 1; i++) {
    cart[i] = 0;
  }
  return cart;
};

// Default wishlist state (New)
const getDefaultWishlist = () => {
    // Try to load from localStorage, else return empty
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : {};
};

export const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const [wishlistItems, setWishlistItems] = useState(getDefaultWishlist()); // --- NEW: Wishlist State ---
  const [products] = useState(PRODUCTS);
  const [user, setUser] = useState(null); 
  const [searchQuery, setSearchQuery] = useState("");

  // --- Auth & Persistence Logic ---
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
  }, []);

  // --- Wishlist Persistence Logic (New) ---
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: 0 })); 
  };

  const updateCartItemCount = (newAmount, itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: newAmount }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = products.find((product) => product.id === Number(item));
        totalAmount += cartItems[item] * itemInfo.price;
      }
    }
    return totalAmount;
  };

  const getTotalItems = () => {
      let total = 0;
      for (const item in cartItems) {
          total += cartItems[item];
      }
      return total;
  };

  const checkout = () => {
      alert("Checkout function coming soon!");
  };

  // --- NEW: Toggle Wishlist Function ---
  const toggleWishlist = (itemId) => {
      setWishlistItems((prev) => ({
          ...prev,
          [itemId]: !prev[itemId] // True ko False, False ko True kar dega
      }));
  };

  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateCartItemCount,
    getTotalCartAmount,
    getTotalItems,
    checkout,
    products,
    user,
    setUser,
    searchQuery,
    setSearchQuery,
    // --- New Exports ---
    wishlistItems, 
    toggleWishlist
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};