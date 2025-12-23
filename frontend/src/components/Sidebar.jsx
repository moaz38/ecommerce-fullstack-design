import React from 'react';
import { FaChevronUp } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <aside className="w-64 flex-shrink-0 pr-4 hidden lg:block">
      
      {/* --- Category Filter --- */}
      <div className="border-t border-border py-4">
        <div className="flex justify-between items-center mb-3">
            <h5 className="font-bold text-dark">Category</h5>
            <FaChevronUp className="text-gray-500 text-xs"/>
        </div>
        <ul className="space-y-2 text-gray-600">
            <li className="cursor-pointer hover:text-primary">Mobile accessory</li>
            <li className="cursor-pointer hover:text-primary">Electronics</li>
            <li className="cursor-pointer hover:text-primary">Smartphones</li>
            <li className="cursor-pointer hover:text-primary">Modern tech</li>
        </ul>
      </div>

      {/* --- Brands Filter --- */}
      <div className="border-t border-border py-4">
         <div className="flex justify-between items-center mb-3">
            <h5 className="font-bold text-dark">Brands</h5>
            <FaChevronUp className="text-gray-500 text-xs"/>
        </div>
        <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-0" /> <span className="text-gray-600">Samsung</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-0" /> <span className="text-gray-600">Apple</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-0" /> <span className="text-gray-600">Huawei</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-0" /> <span className="text-gray-600">Poco</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary focus:ring-0" /> <span className="text-gray-600">Lenovo</span>
            </label>
        </div>
      </div>

      {/* --- Price Range --- */}
      <div className="border-t border-border py-4">
         <div className="flex justify-between items-center mb-3">
            <h5 className="font-bold text-dark">Price range</h5>
            <FaChevronUp className="text-gray-500 text-xs"/>
        </div>
        <div className="flex items-center gap-2 mb-2">
            <input type="number" placeholder="0" className="w-full border border-border px-2 py-1 rounded outline-none" />
            <span className="text-gray-400">to</span>
            <input type="number" placeholder="9999" className="w-full border border-border px-2 py-1 rounded outline-none" />
        </div>
        <button className="w-full bg-white border border-border text-primary font-medium py-1 rounded shadow-sm hover:bg-gray-50">Apply</button>
      </div>

       {/* --- Ratings --- */}
       <div className="border-t border-border py-4">
         <h5 className="font-bold text-dark mb-3">Ratings</h5>
         <div className="space-y-2 text-gray-600">
             <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked readOnly/> ⭐⭐⭐⭐⭐</label>
             <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked readOnly/> ⭐⭐⭐⭐</label>
             <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked readOnly/> ⭐⭐⭐</label>
         </div>
      </div>

    </aside>
  );
};

export default Sidebar;