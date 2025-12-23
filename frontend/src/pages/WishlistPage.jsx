import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaTrash } from 'react-icons/fa';

const WishlistPage = () => {
  const { products, addToCart, wishlistItems, toggleWishlist } = useContext(ShopContext);

  // Filter products that are marked as TRUE in wishlistItems
  const myWishlist = products.filter(p => wishlistItems[p.id]);

  return (
    <div className="bg-gray-50 min-h-screen py-10 font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaHeart className="text-red-500" /> My Favorites (Wishlist)
        </h1>

        {myWishlist.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {myWishlist.map(product => (
                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                        <Link to={`/product/${product.id}`} className="h-48 flex items-center justify-center bg-white p-4 cursor-pointer border-b border-gray-100">
                             <img src={product.image} alt={product.title} className="h-full w-full object-contain mix-blend-multiply" />
                        </Link>
                        <div className="p-4">
                            <h3 className="font-bold text-gray-800 mb-1 truncate">{product.title}</h3>
                            <span className="text-lg font-bold text-gray-900">${product.price}</span>
                            
                            <div className="mt-4 flex gap-2">
                                <button 
                                    onClick={() => addToCart(product.id)}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded text-sm font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
                                >
                                    <FaShoppingCart /> Add to Cart
                                </button>
                                <button 
                                    onClick={() => toggleWishlist(product.id)} // Remove from wishlist
                                    className="p-2 border border-gray-200 rounded text-red-500 hover:bg-red-50 transition"
                                    title="Remove from wishlist"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
                <FaHeart className="mx-auto text-4xl text-gray-200 mb-3" />
                <h3 className="text-lg font-bold text-gray-500">Your wishlist is empty</h3>
                <Link to="/shop" className="text-blue-600 hover:underline mt-2 inline-block">Go to Shop</Link>
            </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;