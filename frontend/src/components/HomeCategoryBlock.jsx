import React from 'react';
import { Link } from 'react-router-dom';

const HomeCategoryBlock = () => {
  return (
    <div className="container mx-auto px-4 mt-8 space-y-6">
      
      {/* --- BLOCK 1: Home and Outdoor --- */}
      <div className="bg-white border border-gray-200 rounded-md flex flex-col lg:flex-row h-auto lg:h-[257px] overflow-hidden font-sans">
        
        {/* Left Banner */}
        <div className="w-full lg:w-[280px] bg-cover bg-center p-5 flex flex-col gap-5 shrink-0" 
             style={{backgroundImage: "url('/Image/backgrounds/Group 969.png')", backgroundColor: '#FFF3E0'}}>
           <h3 className="text-xl font-bold text-gray-800 w-full leading-6">Home and outdoor</h3>
           <Link to="/shop"> 
             <button className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium text-sm w-max shadow-sm hover:bg-gray-100 transition-colors">
               Source now
             </button>
           </Link>
        </div>

        {/* Products Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4">
           {[
             // Humne yahan IDs change kr di hain taake wo apki 35 products list se match karein
             {name: 'Soft chairs', price: '899', img: '/Image/interior/1.png', id: 11}, // Linked to Sofa
             {name: 'Sofa & chair', price: '199', img: '/Image/interior/6.png', id: 14}, // Linked to Office Chair
             {name: 'Kitchen dishes', price: '25', img: '/Image/interior/image 93.png', id: 32}, // Linked to Plant (Decor)
             {name: 'Watch', price: '120', img: '/Image/tech/8.png', id: 6}, // Linked to Tent
             {name: 'Kitchen mixer', price: '50', img: '/Image/interior/9.png', id: 35}, // Linked to Dumbbells (Home gym)
             {name: 'Plant', price: '39', img: '/Image/interior/image 89.png', id: 32}, // Linked to Plant
             {name: 'Home appliance', price: '19', img: '/Image/interior/7.png', id: 11}, // Linked to Sofa
             {name: 'Coffee maker', price: '10', img: '/Image/interior/8.png', id: 14}, // Linked to Chair
           ].map((item, index) => (
             <Link key={index} to={`/product/${item.id}`} className="block h-full"> 
               <div className="flex flex-col justify-between p-3 border-l border-b border-gray-200 hover:shadow-lg transition-shadow cursor-pointer bg-white h-[127px]">
                 <div>
                   <h4 className="font-medium text-gray-800 text-sm mb-1">{item.name}</h4>
                   <p className="text-gray-400 text-xs">From USD {item.price}</p>
                 </div>
                 <img src={item.img} alt={item.name} className="h-14 w-auto object-contain self-end" onError={(e)=>{e.target.style.display='none'}}/>
               </div>
             </Link>
           ))}
        </div>
      </div>

      {/* --- BLOCK 2: Consumer Electronics --- */}
      <div className="bg-white border border-gray-200 rounded-md flex flex-col lg:flex-row h-auto lg:h-[257px] overflow-hidden font-sans">
        
        {/* Left Banner */}
        <div className="w-full lg:w-[280px] bg-cover bg-center p-5 flex flex-col gap-5 shrink-0" 
             style={{backgroundImage: "url('/Image/backgrounds/image 98.png')", backgroundColor: '#E3F0FF'}}>
           <h3 className="text-xl font-bold text-gray-800 w-full leading-6">Consumer electronics and gadgets</h3>
           <Link to="/shop">
              <button className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium text-sm w-max shadow-sm hover:bg-gray-100 transition-colors">
                Source now
              </button>
           </Link>
        </div>

        {/* Products Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4">
           {[
             // Yahan bhi IDs ko electronics items k sath match kia hai
             {name: 'Smart watches', price: '399', img: '/Image/tech/8.png', id: 6}, // Linked to Apple Watch
             {name: 'Cameras', price: '850', img: '/Image/tech/6.png', id: 9}, // Linked to Canon Camera
             {name: 'Headphones', price: '349', img: '/Image/tech/image 86.png', id: 4}, // Linked to Sony Headphones
             {name: 'Electric Kettle', price: '45', img: '/Image/tech/image 85.png', id: 15}, // Linked to Power Bank
             {name: 'Gaming set', price: '89', img: '/Image/tech/image 29.png', id: 34}, // Linked to Gaming Headset
             {name: 'Laptops & PC', price: '1199', img: '/Image/tech/image 34.png', id: 2}, // Linked to MacBook
             {name: 'Smartphones', price: '1199', img: '/Image/tech/image 32.png', id: 3}, // Linked to Samsung S23
             {name: 'Iphone', price: '1299', img: '/Image/tech/image 33.png', id: 1}, // Linked to iPhone 14
           ].map((item, index) => (
             <Link key={index} to={`/product/${item.id}`} className="block h-full">
               <div className="flex flex-col justify-between p-3 border-l border-b border-gray-200 hover:shadow-lg transition-shadow cursor-pointer bg-white h-[127px]">
                 <div>
                   <h4 className="font-medium text-gray-800 text-sm mb-1">{item.name}</h4>
                   <p className="text-gray-400 text-xs">From USD {item.price}</p>
                 </div>
                 <img src={item.img} alt={item.name} className="h-14 w-auto object-contain self-end" onError={(e)=>{e.target.style.display='none'}}/>
               </div>
             </Link>
           ))}
        </div>
      </div>

    </div>
  );
};

export default HomeCategoryBlock;