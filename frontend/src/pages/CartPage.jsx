import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaTrash, FaArrowLeft, FaLock, FaCommentDots, FaTruck, FaShoppingCart } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, products, removeFromCart, addToCart, getTotalCartAmount, checkout } = useContext(ShopContext);
    const totalAmount = getTotalCartAmount();
    const navigate = useNavigate();

    // --- DUMMY "SAVED FOR LATER" ITEMS (Figma Jese) ---
    // Hum products list ma se pehli 4 items utha rahay hain dikhane k liye
    const savedItems = products.slice(0, 4);

    return (
        <div className="container mx-auto p-6 max-w-6xl min-h-screen bg-gray-50 font-sans">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">My Cart ({Object.values(cartItems).reduce((a, b) => a + b, 0)})</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* --- LEFT SIDE: CART ITEMS --- */}
                <div className="flex-1">
                    
                    {/* 1. CART ITEMS LIST */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                        {totalAmount > 0 ? (
                            Object.keys(cartItems).map((itemId) => {
                                const quantity = cartItems[itemId];
                                if (quantity <= 0) return null;
                                const product = products.find((p) => String(p.id) === String(itemId));
                                if (product) {
                                    return (
                                        <div key={product.id} className="flex flex-col sm:flex-row justify-between items-center border-b py-4 last:border-0 gap-4">
                                            <div className="flex items-center gap-4 w-full">
                                                <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded flex items-center justify-center p-2 border border-gray-200">
                                                    <img src={product.image} alt={product.title} className="w-full h-full object-contain mix-blend-multiply" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-800">{product.title}</h3>
                                                    <p className="text-gray-500 text-sm">Size: Medium, Color: Blue</p>
                                                    <p className="text-gray-500 text-sm">Seller: Artel Market</p>
                                                    
                                                    <div className="mt-2 flex gap-2">
                                                        <button 
                                                            onClick={() => removeFromCart(Number(itemId))}
                                                            className="text-red-500 hover:text-red-700 text-sm border border-gray-200 px-3 py-1 rounded shadow-sm bg-white"
                                                        >
                                                            Remove
                                                        </button>
                                                        <button className="text-blue-600 hover:text-blue-800 text-sm border border-gray-200 px-3 py-1 rounded shadow-sm bg-white">
                                                            Save for later
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col items-end gap-1">
                                                <span className="font-bold text-lg text-gray-900">${(product.price * quantity).toFixed(2)}</span>
                                                
                                                {/* Quantity Select (Visual Only for now) */}
                                                <select 
                                                    className="border border-gray-300 rounded px-2 py-1 text-sm outline-none bg-white cursor-pointer"
                                                    value={quantity}
                                                    onChange={(e) => addToCart(product.id)} // Just increments for now
                                                >
                                                    <option>Qty: {quantity}</option>
                                                    <option>Qty: {quantity + 1}</option>
                                                </select>
                                            </div>
                                        </div>
                                    );
                                }
                                return null;
                            })
                        ) : (
                            <div className="text-center py-10">
                                <FaShoppingCart className="mx-auto text-4xl text-gray-300 mb-3"/>
                                <p className="text-gray-500">Your cart is empty</p>
                            </div>
                        )}

                        {/* Buttons: Back to shop & Remove all */}
                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
                             <Link to="/shop" className="bg-blue-600 text-white px-5 py-2 rounded-md font-medium text-sm hover:bg-blue-700 transition shadow-sm flex items-center gap-2">
                                <FaArrowLeft /> Back to shop
                             </Link>
                             <button className="text-blue-600 font-medium text-sm hover:bg-gray-50 px-4 py-2 rounded transition border border-gray-200 bg-white">
                                Remove all
                             </button>
                        </div>
                    </div>

                    {/* 2. SERVICE ICONS (FIGMA STYLE) */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-gray-200 shadow-sm flex-1 min-w-[200px]">
                            <div className="bg-gray-100 p-3 rounded-full text-gray-500"><FaLock /></div>
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">Secure payment</h4>
                                <p className="text-gray-400 text-xs">Have you ever finally just</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-gray-200 shadow-sm flex-1 min-w-[200px]">
                            <div className="bg-gray-100 p-3 rounded-full text-gray-500"><FaCommentDots /></div>
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">Customer support</h4>
                                <p className="text-gray-400 text-xs">Have you ever finally just</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white p-4 rounded-md border border-gray-200 shadow-sm flex-1 min-w-[200px]">
                            <div className="bg-gray-100 p-3 rounded-full text-gray-500"><FaTruck /></div>
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">Free delivery</h4>
                                <p className="text-gray-400 text-xs">Have you ever finally just</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* --- RIGHT SIDE: CHECKOUT --- */}
                <div className="w-full lg:w-[280px] h-fit flex flex-col gap-4">
                    {/* Coupon Code */}
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <p className="text-gray-500 text-sm mb-2">Have a coupon?</p>
                        <div className="flex border border-gray-300 rounded overflow-hidden">
                            <input type="text" placeholder="Add coupon" className="w-full px-3 py-2 text-sm outline-none text-gray-600"/>
                            <button className="px-3 text-blue-600 font-medium text-sm hover:bg-gray-50 border-l border-gray-300">Apply</button>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="flex justify-between mb-2 text-gray-600 text-sm">
                            <span>Subtotal:</span>
                            <span>${totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-2 text-gray-600 text-sm">
                            <span>Discount:</span>
                            <span className="text-red-500">- $60.00</span>
                        </div>
                        <div className="flex justify-between mb-4 text-gray-600 text-sm">
                            <span>Tax:</span>
                            <span className="text-green-600">+$14.00</span>
                        </div>
                        <div className="border-t pt-4 flex justify-between font-bold text-lg mb-6 text-gray-900">
                            <span>Total:</span>
                            <span>${totalAmount > 0 ? (totalAmount - 60 + 14).toFixed(2) : '0.00'}</span>
                        </div>
                        
                        <button 
                            onClick={checkout}
                            className="w-full bg-[#00B517] text-white py-3 rounded-lg font-bold hover:bg-green-600 transition shadow-sm text-sm"
                        >
                            Checkout
                        </button>
                        
                        <div className="flex justify-center gap-2 mt-4 opacity-50">
                             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="visa" className="h-4"/>
                             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="mc" className="h-4"/>
                             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="pp" className="h-4"/>
                        </div>
                    </div>
                </div>

            </div>

            {/* --- SAVED FOR LATER SECTION (New) --- */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Saved for later</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {savedItems.map((item) => (
                        <div key={item.id} className="flex flex-col gap-2">
                             <div className="bg-gray-100 rounded-md p-4 flex items-center justify-center h-48 border border-gray-200 cursor-pointer">
                                 <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                             </div>
                             <div className="font-bold text-gray-800">${item.price}</div>
                             <div className="text-gray-500 text-sm line-clamp-1">{item.title}</div>
                             <button 
                                onClick={() => addToCart(item.id)}
                                className="flex items-center gap-2 text-blue-600 font-medium text-sm border border-gray-200 px-3 py-2 rounded bg-white hover:bg-gray-50 transition justify-center mt-1 shadow-sm"
                             >
                                 <FaShoppingCart /> Move to cart
                             </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- BLUE BANNER (New) --- */}
            <div className="mt-8 mb-8">
                 <div className="bg-blue-600 rounded-lg p-8 flex flex-col md:flex-row justify-between items-center text-white relative overflow-hidden">
                     {/* Background Decoration */}
                     <div className="absolute right-0 top-0 h-full w-1/2 bg-blue-500 transform skew-x-12 opacity-50 pointer-events-none"></div>

                     <div className="z-10 mb-4 md:mb-0">
                         <h3 className="text-2xl font-bold mb-1">Super discount on more than 100 USD</h3>
                         <p className="opacity-80">Have you ever finally just write dummy info</p>
                     </div>
                     
                     <button className="z-10 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded shadow-md transition">
                         Shop now
                     </button>
                 </div>
            </div>

        </div>
    );
};

export default CartPage;