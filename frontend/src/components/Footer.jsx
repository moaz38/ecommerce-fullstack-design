import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaApple, FaGooglePlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white pt-12 pb-8 border-t border-gray-200 font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* GRID: Desktop par 6 columns (Sab aik line mein) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          
          {/* 1. BRAND LOGO & SOCIAL (Restored Original Image) */}
          <div className="col-span-1">
            {/* FIX: Yahan wapis Image laga di hai */}
            <Link to="/" className="block mb-4">
                <img src="/Layout/Brand/logo-colored.png" alt="Logo" className="h-10" />
            </Link>
            
            <p className="text-gray-500 text-sm mb-4">
              Best information about the company goes here but now lorem ipsum is
            </p>
            <div className="flex gap-3 text-gray-400">
               <FaFacebook className="hover:text-blue-600 cursor-pointer text-lg" />
               <FaTwitter className="hover:text-blue-400 cursor-pointer text-lg" />
               <FaLinkedin className="hover:text-blue-700 cursor-pointer text-lg" />
               <FaInstagram className="hover:text-pink-600 cursor-pointer text-lg" />
               <FaYoutube className="hover:text-red-600 cursor-pointer text-lg" />
            </div>
          </div>

          {/* 2. ABOUT */}
          <div>
             <h4 className="font-bold text-gray-800 mb-3">About</h4>
             <ul className="space-y-2 text-gray-500 text-sm">
                <li><Link to="#" className="hover:text-blue-600">About Us</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Find store</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Categories</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Blogs</Link></li>
             </ul>
          </div>

          {/* 3. PARTNERSHIP */}
          <div>
             <h4 className="font-bold text-gray-800 mb-3">Partnership</h4>
             <ul className="space-y-2 text-gray-500 text-sm">
                <li><Link to="#" className="hover:text-blue-600">About Us</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Find store</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Categories</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Blogs</Link></li>
             </ul>
          </div>

          {/* 4. INFORMATION */}
          <div>
             <h4 className="font-bold text-gray-800 mb-3">Information</h4>
             <ul className="space-y-2 text-gray-500 text-sm">
                <li><Link to="#" className="hover:text-blue-600">Help Center</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Money Refund</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Shipping</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Contact us</Link></li>
             </ul>
          </div>

          {/* 5. FOR USERS */}
          <div>
             <h4 className="font-bold text-gray-800 mb-3">For users</h4>
             <ul className="space-y-2 text-gray-500 text-sm">
                <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
                <li><Link to="/signup" className="hover:text-blue-600">Register</Link></li>
                <li><Link to="#" className="hover:text-blue-600">Settings</Link></li>
                <li><Link to="#" className="hover:text-blue-600">My Orders</Link></li>
             </ul>
          </div>

          {/* 6. GET APP */}
          <div>
             <h4 className="font-bold text-gray-800 mb-3">Get app</h4>
             <div className="flex flex-col gap-2">
                <button className="bg-black text-white px-3 py-2 rounded flex items-center gap-2 hover:bg-gray-800 transition w-full sm:w-fit">
                    <FaApple className="text-2xl" />
                    <div className="text-left leading-tight">
                        <div className="text-[10px]">Download on the</div>
                        <div className="text-sm font-bold">App Store</div>
                    </div>
                </button>
                <button className="bg-black text-white px-3 py-2 rounded flex items-center gap-2 hover:bg-gray-800 transition w-full sm:w-fit">
                    <FaGooglePlay className="text-xl" />
                    <div className="text-left leading-tight">
                        <div className="text-[10px]">GET IT ON</div>
                        <div className="text-sm font-bold">Google Play</div>
                    </div>
                </button>
             </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
           <p>© 2023 Ecommerce. All rights reserved.</p>
           <div className="flex items-center gap-1 mt-2 md:mt-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-70" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-70" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 opacity-70" />
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;