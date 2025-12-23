import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaCheck, FaHeart, FaShoppingBasket, FaEnvelope } from 'react-icons/fa';
import { ShopContext } from '../context/ShopContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart, products, user } = useContext(ShopContext); 
  
  const navigate = useNavigate();
  
  const product = products.find((e) => e.id === Number(id));
  const [activeImg, setActiveImg] = useState('');

  // --- LOGIC: Find Related Products (Same Category) ---
  // Ye automatically same category ki 5 aur products dhund kar laye ga
  // ?. use kiya taake agar product load na ho to error na aye
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 5);

  useEffect(() => {
    window.scrollTo(0, 0); // Page hamesha top se shuru hoga

    if (product) {
        setActiveImg(product.image);
    }
  }, [product, id]);

  // --- LOGIC: Save for later button acts as Add to Cart ---
  const handleAddToCart = () => {
    if (user) {
        addToCart(product.id);
        // Alert removed as requested (Khamoshi se cart ma add ho jaye ga)
    } else {
        navigate('/login');
    }
  };

  const handleInquiry = () => {
      alert("Inquiry feature coming soon!");
  };

  if (!product) {
      return <div className="text-center py-20 text-2xl font-bold text-red-500">Product not found!</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-10 font-sans">
      
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 max-w-6xl py-4 text-sm text-gray-500">
        <Link to="/" className="hover:text-blue-600">Home</Link> <span className="mx-2">&gt;</span> 
        <Link to="/shop" className="hover:text-blue-600">Shop</Link> <span className="mx-2">&gt;</span> 
        <span className="text-gray-400">{product.category}</span>
      </div>

      {/* Main Grid */}
      <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* --- LEFT & CENTER: Product Main Info --- */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-md p-4 flex flex-col md:flex-row gap-8">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <div className="border border-gray-200 rounded p-2 h-64 flex items-center justify-center bg-white">
              <img 
                src={activeImg || product.image} 
                alt={product.title} 
                className="h-full object-contain mix-blend-multiply" 
                onError={(e) => e.target.style.display = 'none'}
              /> 
            </div>
            
            <div className="flex gap-2 overflow-x-auto">
               {[product.image, product.image, product.image].map((img, index) => (
                 <div 
                   key={index} 
                   onClick={() => setActiveImg(img)} 
                   className={`border rounded p-1 w-14 h-14 cursor-pointer hover:border-blue-600 ${activeImg === img ? 'border-blue-600' : 'border-gray-200'}`}
                 >
                    <img src={img} alt="thumb" className="w-full h-full object-contain"/>
                 </div>
               ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex-1">
             <div className="text-green-600 text-sm flex items-center gap-1 mb-2">
               <FaCheck /> <span>In stock</span>
             </div>
             
             <h1 className="text-xl font-bold text-gray-800 mb-2">{product.title}</h1>
             
             <div className="flex items-center gap-4 text-sm mb-3">
               <div className="flex text-orange-400">
                 <FaStar/><FaStar/><FaStar/><FaStar/><span className="text-gray-300"><FaStar/></span>
               </div>
               <span className="text-orange-500">{product.rating}</span>
               <span className="text-gray-400">•</span>
               <span className="text-gray-500">{product.reviews} reviews</span>
               <span className="text-gray-400">•</span>
               <span className="text-gray-500">154 sold</span>
             </div>

             <div className="bg-orange-50 p-4 flex flex-wrap gap-4 md:gap-10 mb-4 rounded">
                <div className="border-r border-gray-300 pr-4 md:pr-10">
                   <h3 className="text-red-500 font-bold text-lg">${product.price}</h3>
                   <p className="text-gray-500 text-xs">1 pcs</p>
                </div>
                <div className="border-r border-gray-300 pr-4 md:pr-10">
                   <h3 className="text-gray-800 font-bold text-lg">${(product.price * 0.9).toFixed(2)}</h3>
                   <p className="text-gray-500 text-xs">10-100 pcs</p>
                </div>
             </div>

             <div className="border-b border-gray-200 pb-4 mb-4">
                <div className="grid grid-cols-2 gap-y-2 text-sm max-w-xs">
                   <div className="text-gray-500">Category:</div> <div className="text-gray-800">{product.category}</div>
                   <div className="text-gray-500">Condition:</div> <div className="text-gray-800">{product.isNew ? 'Brand New' : 'Used'}</div>
                   <div className="text-gray-500">Material:</div> <div className="text-gray-800">Premium</div>
                   <div className="text-gray-500">Design:</div> <div className="text-gray-800">Modern</div>
                </div>
             </div>
          </div>
        </div>

        {/* --- RIGHT: Supplier / Action Box --- */}
        <div className="bg-white border border-gray-200 rounded-md p-4 h-max">
           <div className="flex items-center gap-3 border-b border-gray-200 pb-4 mb-4">
              <div className="bg-blue-100 text-blue-600 font-bold w-10 h-10 flex items-center justify-center rounded text-xl">R</div>
              <div>
                 <h4 className="font-medium text-gray-800">Supplier</h4>
                 <p className="text-sm text-gray-500">Global Traders</p>
              </div>
           </div>

           <div className="space-y-3 text-sm text-gray-500 mb-6">
              <div className="flex items-center gap-2">
                 <img src="https://flagsapi.com/PK/flat/16.png" alt="flag"/> <span>Pakistan, Lahore</span>
              </div>
              <div className="flex items-center gap-2">
                 <FaCheck className="text-gray-400"/> <span>Verified Seller</span>
              </div>
              <div className="flex items-center gap-2">
                 <FaShoppingBasket className="text-gray-400"/> <span>Worldwide shipping</span>
              </div>
           </div>

           <button 
             onClick={handleInquiry}
             className="w-full bg-blue-600 text-white font-medium py-2 rounded-md mb-2 hover:bg-blue-700 transition flex items-center justify-center gap-2"
           >
             <FaEnvelope /> Send inquiry
           </button>
           
           <button className="w-full bg-white border border-gray-200 text-blue-600 font-medium py-2 rounded-md hover:bg-gray-50 transition">
             Seller's profile
           </button>
           
           <div className="flex justify-center mt-4">
              <button 
                // Ye button 'Add to Cart' ka kaam karega (User Requirement)
                onClick={handleAddToCart} 
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition font-medium"
              >
                 <FaHeart /> Save for later
              </button>
           </div>
        </div>

      </div>

      {/* Description & Sidebar */}
      <div className="container mx-auto px-4 max-w-6xl mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
         
         {/* Description Tab Style */}
         <div className="lg:col-span-3 bg-white border border-gray-200 rounded-md">
            {/* Fake Tabs Header */}
            <div className="border-b border-gray-200 px-6 pt-4 flex gap-8 text-gray-500 text-sm font-medium">
               <span className="text-blue-600 border-b-2 border-blue-600 pb-3 cursor-pointer">Description</span>
               <span className="hover:text-blue-600 cursor-pointer pb-3">Reviews</span>
               <span className="hover:text-blue-600 cursor-pointer pb-3">Shipping</span>
               <span className="hover:text-blue-600 cursor-pointer pb-3">About seller</span>
            </div>
            
            <div className="p-6">
                <p className="text-gray-500 text-sm leading-6">
                {product.description}
                <br/><br/>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                
                {/* Specs Table like Figma */}
                <div className="mt-6 border border-gray-200 rounded">
                    <table className="w-full text-sm text-gray-600">
                        <tbody>
                            <tr className="border-b bg-gray-50"><td className="p-2 border-r">Model</td><td className="p-2">#8786867</td></tr>
                            <tr className="border-b"><td className="p-2 border-r">Style</td><td className="p-2">Classic style</td></tr>
                            <tr className="border-b bg-gray-50"><td className="p-2 border-r">Certificate</td><td className="p-2">ISO-898921212</td></tr>
                            <tr className=""><td className="p-2 border-r">Warranty</td><td className="p-2">2 Years</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
         </div>

         {/* Right Sidebar: You may like (Updated List) */}
         <div className="bg-white border border-gray-200 rounded-md p-4 h-fit">
            <h4 className="font-bold text-gray-800 mb-4">You may like</h4>
            
            {/* Show 3-4 random products as suggestions */}
            {products.slice(0, 4).map((item) => (
                <Link key={item.id} to={`/product/${item.id}`} className="flex gap-3 mb-4 cursor-pointer hover:bg-gray-50 p-1 rounded">
                    <div className="w-16 h-16 border border-gray-200 rounded flex items-center justify-center p-1 bg-white">
                        <img src={item.image} alt="pic" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div>
                        <h5 className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</h5>
                        <p className="text-gray-400 text-xs mt-1">${item.price} - ${item.price + 50}</p>
                    </div>
                </Link>
            ))}
         </div>
      </div>

      {/* --- NEW SECTION: RELATED PRODUCTS --- */}
      <div className="container mx-auto px-4 max-w-6xl mt-6">
        <div className="bg-white border border-gray-200 rounded-md p-6">
           <h3 className="font-bold text-gray-800 text-lg mb-6">Related products</h3>
           
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {relatedProducts.length > 0 ? relatedProducts.map((item) => (
                  <Link key={item.id} to={`/product/${item.id}`} className="block">
                      <div className="border border-gray-200 rounded-md p-4 mb-2 hover:shadow-lg transition bg-white h-48 flex items-center justify-center">
                          <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                      </div>
                      <h4 className="text-gray-800 text-sm font-medium truncate">{item.title}</h4>
                      <p className="text-gray-500 text-xs">${item.price} - ${item.price + 20}</p>
                  </Link>
              )) : <p className="col-span-full text-gray-400 text-sm">No related products found.</p>}
           </div>
        </div>
      </div>

      {/* --- NEW SECTION: BLUE DISCOUNT BANNER --- */}
      <div className="container mx-auto px-4 max-w-6xl mt-6">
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

export default ProductDetailPage;