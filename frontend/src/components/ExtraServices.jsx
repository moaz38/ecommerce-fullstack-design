import React from 'react';
import { FaSearch, FaBoxOpen, FaPaperPlane, FaShieldAlt } from 'react-icons/fa';

const ExtraServices = () => {
  const services = [
    {id:1, title: 'Source from Industry Hubs', icon: <FaSearch />, img: '/Image/backgrounds/Mask group.png'},
    {id:2, title: 'Customize Your Products', icon: <FaBoxOpen />, img: '/Image/backgrounds/Mask group (1).png'},
    {id:3, title: 'Fast, reliable shipping by ocean or air', icon: <FaPaperPlane />, img: '/Image/backgrounds/image 106.png'},
    {id:4, title: 'Product monitoring and inspection', icon: <FaShieldAlt />, img: '/Image/backgrounds/image 107.png'},
  ];

  return (
    <section className="container mx-auto px-4 mt-8">
      <h3 className="text-xl font-bold mb-4">Our extra services</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-border rounded-md overflow-hidden relative cursor-pointer hover:shadow-md">
            <div className="h-32 bg-gray-200">
               {/* Image Background */}
               <img src={service.img} alt="" className="w-full h-full object-cover opacity-80" onError={(e)=>e.target.style.backgroundColor='#ccc'}/>
            </div>
            <div className="p-4 pt-10 relative">
               {/* Floating Icon */}
               <div className="absolute -top-7 right-4 bg-blue-100 p-3 rounded-full border-2 border-white text-dark">
                 {service.icon}
               </div>
               <h4 className="font-medium text-dark w-2/3">{service.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExtraServices;