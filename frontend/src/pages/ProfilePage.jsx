import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaBox, FaMapMarkerAlt, FaSignOutAlt, FaCreditCard, FaEnvelope, FaPhone, FaShoppingBag } from 'react-icons/fa';
import { ShopContext } from '../context/ShopContext';

const ProfilePage = () => {
  const navigate = useNavigate();
  // Context se cartItems aur products mangwa liye
  const { setUser, cartItems, products, getTotalCartAmount } = useContext(ShopContext);
  
  const [activeTab, setActiveTab] = useState('orders'); 
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate('/login');
    } else {
      setUserInfo(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate('/login');
  };

  // --- LOGIC: Cart items ko Order History bana kar dikhana ---
  const totalAmount = getTotalCartAmount();
  
  // Hum cartItems object ko array ma convert kr rahay hain taake list show ho sakay
  const myOrders = Object.keys(cartItems).map((itemId) => {
      const quantity = cartItems[itemId];
      if (quantity > 0) {
          const product = products.find((p) => p.id === Number(itemId));
          return { ...product, quantity }; // Product k sath quantity bhi bhej di
      }
      return null;
  }).filter((item) => item !== null); // Jo null hain (0 quantity) unko nikal dia

  if (!userInfo) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Account</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* --- LEFT SIDEBAR --- */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col items-center text-center mb-4">
               <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mb-3">
                 {userInfo.name.charAt(0)}
               </div>
               <h2 className="text-lg font-bold text-gray-800">{userInfo.name}</h2>
               <p className="text-gray-500 text-sm">{userInfo.email}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
               <button 
                 onClick={() => setActiveTab('orders')}
                 className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition ${activeTab === 'orders' ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
               >
                 <FaBox /> My Orders
               </button>
               <button 
                 onClick={() => setActiveTab('settings')}
                 className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition ${activeTab === 'settings' ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
               >
                 <FaUser /> Personal Info
               </button>
               <button className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                 <FaMapMarkerAlt /> Addresses
               </button>
               <button className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                 <FaCreditCard /> Payment Method
               </button>
               <button 
                 onClick={handleLogout}
                 className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-600 hover:bg-red-50 transition border-t border-gray-100"
               >
                 <FaSignOutAlt /> Log out
               </button>
            </div>
          </div>

          {/* --- RIGHT CONTENT AREA --- */}
          <div className="flex-1">
            
            {/* 1. ORDERS TAB (REAL DATA FROM CART) */}
            {activeTab === 'orders' && (
               <div className="bg-white border border-gray-200 rounded-lg p-6">
                 <h3 className="text-xl font-bold text-gray-800 mb-4">Order History</h3>
                 
                 {myOrders.length > 0 ? (
                   <div className="overflow-x-auto">
                     <table className="w-full text-left text-sm text-gray-600">
                       <thead className="bg-gray-50 text-gray-700 uppercase font-medium">
                         <tr>
                           <th className="p-3">Item</th>
                           <th className="p-3">Date</th>
                           <th className="p-3">Status</th>
                           <th className="p-3">Total</th>
                           <th className="p-3">Action</th>
                         </tr>
                       </thead>
                       <tbody>
                         {myOrders.map((item, index) => (
                           <tr key={index} className="border-b last:border-0 hover:bg-gray-50 transition">
                             <td className="p-3 font-medium text-gray-800 flex items-center gap-2">
                                <img src={item.image} alt="img" className="w-8 h-8 object-contain" />
                                <span className="truncate w-32" title={item.title}>{item.title}</span>
                             </td>
                             <td className="p-3">Just Now</td>
                             <td className="p-3">
                               <span className="px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                                 Processing
                               </span>
                             </td>
                             <td className="p-3 font-bold text-gray-800">${item.price * item.quantity}</td>
                             <td className="p-3">
                               <Link to={`/product/${item.id}`} className="text-blue-600 hover:underline">View</Link>
                             </td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                   </div>
                 ) : (
                   /* EMPTY STATE (Jab Cart khali ho) */
                   <div className="flex flex-col items-center justify-center py-10">
                      <div className="bg-gray-100 p-4 rounded-full mb-3">
                         <FaShoppingBag className="text-3xl text-gray-400" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-700">No orders yet</h4>
                      <p className="text-gray-500 text-sm mb-4">You haven't placed any orders yet.</p>
                      <Link to="/shop" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
                         Start Shopping
                      </Link>
                   </div>
                 )}
               </div>
            )}

            {/* 2. SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                 <h3 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                       <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50">
                          <FaUser className="text-gray-400 mr-2"/>
                          <input type="text" value={userInfo.name} disabled className="bg-transparent w-full outline-none text-gray-600"/>
                       </div>
                    </div>

                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                       <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50">
                          <FaEnvelope className="text-gray-400 mr-2"/>
                          <input type="text" value={userInfo.email} disabled className="bg-transparent w-full outline-none text-gray-600"/>
                       </div>
                    </div>

                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                       <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                          <FaPhone className="text-gray-400 mr-2"/>
                          <input type="text" placeholder="+92 300 1234567" className="w-full outline-none text-gray-800"/>
                       </div>
                    </div>

                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                       <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
                          <FaMapMarkerAlt className="text-gray-400 mr-2"/>
                          <input type="text" placeholder="Lahore, Pakistan" className="w-full outline-none text-gray-800"/>
                       </div>
                    </div>
                 </div>

                 <div className="mt-6 flex justify-end">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition">
                       Save Changes
                    </button>
                 </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;