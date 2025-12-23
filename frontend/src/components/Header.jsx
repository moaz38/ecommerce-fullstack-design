import React, { useContext } from 'react';
import { FaUser, FaShoppingCart, FaCommentDots, FaHeart } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom'; 
import { ShopContext } from '../context/ShopContext'; 

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // FIX: Ab hum direct Context se user le rahe hain taake foran update ho
  const { getTotalItems, searchQuery, setSearchQuery, user } = useContext(ShopContext);
  const totalItems = getTotalItems(); 

  const handleSearchChange = (e) => {
    const text = e.target.value;
    setSearchQuery(text); 
    if (text && location.pathname !== '/shop') {
        navigate('/shop');
    }
  };

  // FIX: Profile Click Logic
  const handleProfileClick = () => {
    if (user) {
        navigate('/profile'); // Agar login hai to Profile
    } else {
        navigate('/login');   // Agar nahi to Login
    }
  };

  return (
    <header className="bg-white py-4 border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl flex justify-between items-center">
        
        <Link to="/" className="cursor-pointer flex items-center">
             <img src="/Layout/Brand/logo-colored.png" alt="Logo" className="h-10" />
        </Link>

        {/* --- SEARCH BAR --- */}
        <div className="flex-1 max-w-2xl mx-8 hidden md:block">
          <div className="flex border-2 border-blue-600 rounded-md overflow-hidden">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full px-4 py-2 outline-none"
              value={searchQuery}
              onChange={handleSearchChange} 
            />
            <button 
                onClick={() => navigate('/shop')}
                className="bg-blue-600 text-white px-6 font-medium hover:bg-blue-700 transition"
            >
                Search
            </button>
          </div>
        </div>

        {/* --- RIGHT ICONS (Figma Style: Profile, Message, Favorites, Cart) --- */}
        <div className="flex gap-6 text-gray-500 items-center">
          
          {/* 1. Profile */}
          <div onClick={handleProfileClick} className="flex flex-col items-center cursor-pointer hover:text-blue-600 transition">
            <FaUser className={user ? "text-blue-600 text-lg" : "text-lg"} /> 
            <span className="text-xs mt-1">{user ? user.name.split(' ')[0] : 'Profile'}</span>
          </div>

          {/* 2. Message */}
          <div className="flex flex-col items-center cursor-pointer hover:text-blue-600 transition">
            <FaCommentDots className="text-lg" />
            <span className="text-xs mt-1">Message</span>
          </div>

          {/* 3. Favorites (Heart) - NEW ADDED */}
          <Link to="/wishlist" className="flex flex-col items-center cursor-pointer hover:text-blue-600 transition">
            <FaHeart className="text-lg" />
            <span className="text-xs mt-1">Orders</span> {/* Figma ma 'Orders' likha ha, functionality Favorites ki ha */}
          </Link>
          
          {/* 4. Cart */}
          <Link to="/cart" className="flex flex-col items-center cursor-pointer hover:text-blue-600 text-gray-500 relative transition">
            {totalItems > 0 && (
                <div className="absolute -top-2 right-0 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                    {totalItems}
                </div>
            )}
            <FaShoppingCart className="text-lg" />
            <span className="text-xs mt-1">My cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;