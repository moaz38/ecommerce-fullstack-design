import React from 'react';
import { Routes, Route } from 'react-router-dom';

// --- IMPORTANT: CONTEXT IMPORT ---
import { ShopContextProvider } from './context/ShopContext'; 

// Components
import Header from './components/Header';
import Menubar from './components/Menubar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';

// Auth Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage'; // <--- 1. New Page Import kiya

// Cart Page
import CartPage from './pages/CartPage'; 

import { 
  HotOffersPage, 
  GiftBoxesPage, 
  ProjectsPage, 
  MenuItemsPage, 
  HelpPage 
} from './pages/ExtraPages'; 

function App() {
  return (
    <ShopContextProvider>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <Menubar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ProductListPage />} />
            <Route path="/products" element={<ProductListPage />} />
            
            <Route path="/hot-offers" element={<HotOffersPage />} />
            <Route path="/gift-boxes" element={<GiftBoxesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/menu-item" element={<MenuItemsPage />} />
            <Route path="/help" element={<HelpPage />} />
            
            <Route path="/product/:id" element={<ProductDetailPage />} />
            
            {/* Cart Route */}
            <Route path="/cart" element={<CartPage />} />

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* Wishlist Route - NEW ADDED */}
            <Route path="/wishlist" element={<WishlistPage />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </ShopContextProvider>
  );
}

export default App;