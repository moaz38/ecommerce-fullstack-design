import React from 'react';

const Recommended = () => {
  // Dummy data for design look
  const items = [
    { id: 1, price: '$10.30', desc: 'T-shirts with multiple colors for men', img: 'public/Layout/alibaba/Image/cloth/Bitmap.png' },
    { id: 2, price: '$80.95', desc: 'Jeans bag for travel for men', img: 'public/Layout/alibaba/Image/cloth/image 26.png' },
    { id: 3, price: '$12.50', desc: 'Blue wallet for men leather', img: 'public/Layout/alibaba/Image/cloth/image 24.png' },
    { id: 4, price: '$34.00', desc: 'Jeans short for men blue color ', img: 'public/Layout/alibaba/Image/cloth/Bitmap (2).png' },
    { id: 5, price: '$99.00', desc: 'Casual Coat for men', img: 'public/Layout/alibaba/Image/cloth/image 30.png' },
    { id: 6, price: '$9.99', desc: 'Headset for gaming', img: '/Image/tech/image 29.png' },
    { id: 7, price: '$500.00', desc: 'Brown winter coat medium size', img: 'public/Layout/alibaba/Image/cloth/2 1.png' },
    { id: 8, price: '$120.00', desc: 'Camera for photography', img: '/Image/tech/6.png' },
  ];

  return (
    <section className="container mx-auto px-4 mt-8 mb-10">
      <h3 className="text-xl font-bold mb-4">Recommended items</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white border border-border rounded-md p-4 hover:shadow-md transition cursor-pointer">
            <div className="h-40 flex items-center justify-center mb-3">
               <img 
                 src={item.img} 
                 alt="Product" 
                 className="h-full object-contain"
                 onError={(e) => {e.target.src='https://via.placeholder.com/150';}} 
               />
            </div>
            <h4 className="font-bold text-dark">{item.price}</h4>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommended;