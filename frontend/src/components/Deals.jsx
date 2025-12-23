import React, { useState, useEffect } from 'react';

const Deals = () => {
  // --- TIMER LOGIC START ---
  
  // 1. Calculate Time Function
  const calculateTimeLeft = () => {
    // Target Date: 4 din baad ka time set kar rahay hain (Dynamically)
    // Aap chahain to koi fix date bhi laga sakte hain e.g. new Date("2025-01-01")
    const difference = +new Date("2025-12-30") - +new Date(); 
    
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
        // Agar time guzar jaye to sab zero
        timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    // Har 1 second (1000ms) baad ye chalega aur time update karega
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Jab component band ho to timer clear kar do
    return () => clearInterval(timer);
  }, []);

  // Helper: Agar number 10 se chota ho to shuru ma '0' lagao (e.g., 5 ki jaga 05)
  const formatTime = (time) => {
      return time < 10 ? `0${time}` : time;
  };
  // --- TIMER LOGIC END ---

  return (
    <section className="container mx-auto px-4 mt-6">
      <div className="bg-white border border-gray-200 rounded-md flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Timer & Text */}
        <div className="w-full md:w-64 p-4 border-r border-gray-200">
          <h3 className="text-lg font-bold mb-1">Deals and offers</h3>
          <p className="text-gray-500 text-sm mb-3">Hygiene equipments</p>
          
          {/* Timer Boxes (AB YE LIVE HAIN) */}
          <div className="flex gap-2 mb-4">
            <div className="bg-gray-800 text-white p-2 rounded w-11 text-center">
              <span className="font-bold text-sm">{formatTime(timeLeft.days)}</span>
              <p className="text-[10px] text-gray-400">Days</p>
            </div>
            <div className="bg-gray-800 text-white p-2 rounded w-11 text-center">
              <span className="font-bold text-sm">{formatTime(timeLeft.hours)}</span>
              <p className="text-[10px] text-gray-400">Hour</p>
            </div>
            <div className="bg-gray-800 text-white p-2 rounded w-11 text-center">
              <span className="font-bold text-sm">{formatTime(timeLeft.minutes)}</span>
              <p className="text-[10px] text-gray-400">Min</p>
            </div>
            <div className="bg-gray-800 text-white p-2 rounded w-11 text-center">
              <span className="font-bold text-sm">{formatTime(timeLeft.seconds)}</span>
              <p className="text-[10px] text-gray-400">Sec</p>
            </div>
          </div>
        </div>

        {/* Right Side: Products Grid (Ye wesa hi hai jesa apka tha) */}
        <div className="flex-1 flex overflow-x-auto">
          {/* Product 1 */}
          <div className="flex-1 min-w-[140px] p-4 border-r border-gray-200 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition">
            <img src="/Image/tech/8.png" className="h-24 object-contain mb-3" alt="Watch" />
            <p className="text-sm text-gray-800 mb-1">Smart Watches</p>
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs font-bold">-25%</span>
          </div>

          {/* Product 2 */}
          <div className="flex-1 min-w-[140px] p-4 border-r border-gray-200 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition">
            <img src="/Image/tech/image 34.png" className="h-24 object-contain mb-3" alt="Laptop" />
            <p className="text-sm text-gray-800 mb-1">Laptops</p>
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs font-bold">-15%</span>
          </div>

          {/* Product 3 */}
          <div className="flex-1 min-w-[140px] p-4 border-r border-gray-200 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition">
            <img src="/Image/tech/6.png" className="h-24 object-contain mb-3" alt="Camera" />
            <p className="text-sm text-gray-800 mb-1">GoPro Cameras</p>
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs font-bold">-40%</span>
          </div>

          {/* Product 4 */}
          <div className="flex-1 min-w-[140px] p-4 border-r border-gray-200 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition">
            <img src="/Image/tech/image 29.png" className="h-24 object-contain mb-3" alt="Headphones" onError={(e)=>e.target.style.display='none'}/>
            <p className="text-sm text-gray-800 mb-1">Headphones</p>
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs font-bold">-25%</span>
          </div>

           {/* Product 5 */}
           <div className="flex-1 min-w-[140px] p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition">
            <img src="/Image/tech/image 33.png" className="h-24 object-contain mb-3" alt="Phone" onError={(e)=>e.target.style.display='none'}/>
            <p className="text-sm text-gray-800 mb-1">Canon Cam</p>
            <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs font-bold">-25%</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Deals;