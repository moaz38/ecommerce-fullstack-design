import React, { useState } from 'react';
import { FaBars, FaChevronDown } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Menubar = () => {
  const [showHelp, setShowHelp] = useState(false);
  const location = useLocation(); 

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `cursor-pointer transition-colors ${isActive ? 'text-blue-600' : 'hover:text-blue-600 text-gray-700'}`;
  };

  return (
    <nav className="bg-white border-b border-gray-200 hidden md:block relative z-40 shadow-sm">
      {/* FIX: 'max-w-6xl' added here too */}
      <div className="container mx-auto px-4 max-w-6xl h-14 flex justify-between items-center text-sm font-bold text-gray-800">
        
        {/* LEFT SIDE: Menu Links */}
        <div className="flex items-center gap-6">
          <Link to="/shop" className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors">
            <FaBars />
            <span>All category</span>
          </Link>

          <Link to="/hot-offers" className={getLinkClass('/hot-offers')}>Hot offers</Link>
          <Link to="/gift-boxes" className={getLinkClass('/gift-boxes')}>Gift boxes</Link>
          <Link to="/projects" className={getLinkClass('/projects')}>Projects</Link>
          <Link to="/menu-item" className={getLinkClass('/menu-item')}>Menu item</Link>
          
          <div 
            className="relative flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors"
            onMouseEnter={() => setShowHelp(true)}
            onMouseLeave={() => setShowHelp(false)}
          >
            <Link to="/help">Help</Link>
            <FaChevronDown size={10} />
            
            {showHelp && (
              <div className="absolute top-full left-0 mt-0 w-32 bg-white border border-gray-200 shadow-lg rounded-md py-2 flex flex-col z-50 font-normal">
                <Link to="/help" className="px-4 py-2 hover:bg-gray-100 text-gray-700">FAQ</Link>
                <Link to="/help" className="px-4 py-2 hover:bg-gray-100 text-gray-700">Contact Us</Link>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Language & Country */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition-colors">
            <span>English, USD</span>
            <FaChevronDown size={10} />
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors">
            <span>Ship to</span>
            <img 
                src="https://flagsapi.com/PK/flat/24.png" 
                alt="PK Flag" 
                className="h-5 w-auto object-contain"
            />
            <FaChevronDown size={10} />
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Menubar;