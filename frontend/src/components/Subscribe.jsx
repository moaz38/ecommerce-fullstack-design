import React from 'react';

const Subscribe = () => {
  return (
    // FIX: 'w-full bg-gray-100' bahar lagaya taake background pura screen par aaye
    <div className="w-full bg-gray-100 py-10 mt-12">
      
      {/* Content ko center karne k liye container use kiya */}
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Subscribe on our newsletter</h3>
        <p className="text-gray-500 text-sm mb-6">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>

        <div className="flex justify-center items-center gap-2 max-w-md mx-auto">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              ✉️
            </span>
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full py-2 pl-10 pr-3 rounded border border-gray-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition">
            Subscribe
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default Subscribe;