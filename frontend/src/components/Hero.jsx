import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 

const Hero = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.reload(); 
  };

  return (
    <section className="bg-white p-4">
      <div className="container mx-auto">
        <div className="bg-white rounded-md border border-gray-300 p-4 flex gap-4 h-[400px]"> 
          
          {/* --- 1. LEFT SIDEBAR (Categories) --- */}
          <aside className="hidden md:block w-64 pr-2 overflow-y-auto">
            <ul className="space-y-1 text-gray-600">
              <li className="bg-blue-50 font-medium text-gray-900 p-2 rounded-md cursor-pointer transition">Automobiles</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Clothes and wear</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Home interiors</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Computer and tech</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Tools, equipments</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Sports and outdoor</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Animal and pets</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">Machinery tools</li>
              <li className="hover:bg-gray-100 p-2 rounded-md cursor-pointer transition text-sm">More category</li>
            </ul>
          </aside>

          {/* --- 2. MAIN BANNER --- */}
          <div className="flex-1 h-full relative rounded-md overflow-hidden bg-cover bg-center" style={{backgroundImage: "url('/Image/backgrounds/Banner-board-800x420 2.png')"}}>
              <div className="absolute top-12 left-10 z-10">
                <h2 className="text-2xl font-light mb-1">Latest trending</h2>
                <h1 className="text-3xl font-bold mb-4 text-gray-900">Electronic items</h1>
                <Link to="/shop" className="bg-white text-gray-900 px-4 py-2 rounded-md shadow-sm font-medium hover:bg-gray-100 text-sm inline-block">
                  Learn more
                </Link>
              </div>
          </div>

          {/* --- 3. RIGHT CARD (User Info) --- */}
          <div className="hidden lg:flex w-52 flex-col gap-2 h-full">
            
            {/* User Welcome Card */}
            <div className="bg-[#E3F0FF] p-3 rounded-md flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <div className="bg-blue-200 rounded-full h-10 w-10 flex items-center justify-center text-white overflow-hidden">
                     {user ? (
                        <span className="text-blue-600 font-bold text-lg">{user.name.charAt(0)}</span>
                     ) : (
                        <img src="https://via.placeholder.com/40" alt="user" className="opacity-50"/> 
                     )}
                   </div>
                   <div>
                     <p className="text-gray-900 font-semibold text-sm">
                        Hi, {user ? user.name.split(' ')[0] : 'user'}
                     </p>
                     <p className="text-gray-500 text-xs">let's get started</p>
                   </div>
                </div>
              </div>

              {/* Buttons Logic - FIX: Removed duplicate classes (bg-primary/text-primary) */}
              <div className="space-y-1">
                {user ? (
                    <>
                        <Link to="/profile" className="block text-center w-full bg-blue-600 text-white text-xs font-medium py-1.5 rounded hover:bg-blue-700">
                            View Profile
                        </Link>
                        <button onClick={handleLogout} className="block w-full bg-white text-blue-600 border border-gray-300 text-xs font-medium py-1.5 rounded hover:bg-gray-50">
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/signup" className="block text-center w-full bg-blue-600 text-white text-xs font-medium py-1.5 rounded hover:bg-blue-700">
                            Join now
                        </Link>
                        <Link to="/login" className="block text-center w-full bg-white text-blue-600 border border-gray-300 text-xs font-medium py-1.5 rounded hover:bg-gray-50">
                            Log in
                        </Link>
                    </>
                )}
              </div>
            </div>

            {/* Promo Card 1 (Orange) */}
            <div className="bg-[#F38332] text-white p-4 rounded-md text-xs leading-5 h-24 flex items-center">
              Get US $10 off with a new supplier
            </div>

            {/* Promo Card 2 (Teal) */}
            <div className="bg-[#55BDC3] text-white p-4 rounded-md text-xs leading-5 h-24 flex items-center">
              Send quotes with supplier preferences
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;