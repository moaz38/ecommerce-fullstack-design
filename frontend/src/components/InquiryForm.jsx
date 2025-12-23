import React from 'react';

const InquiryForm = () => {
  return (
    <section className="container mx-auto px-4 mt-8">
      <div className="bg-gradient-to-r from-blue-500 to-blue-400 rounded-md p-8 flex flex-col md:flex-row justify-between relative overflow-hidden">
        
        {/* Background Pattern (Optional Decoration) */}
        <div className="absolute inset-0 opacity-10 bg-[url('/Image/backgrounds/pattern.png')]"></div>

        {/* Left Text */}
        <div className="md:w-1/2 text-white z-10 pr-10 mb-6 md:mb-0">
          <h2 className="text-3xl font-bold mb-4">An easy way to send requests to all suppliers</h2>
          <p className="text-blue-100">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.</p>
        </div>

        {/* Right Form */}
        <div className="bg-white rounded-md p-5 shadow-lg z-10 md:w-[400px]">
          <h3 className="font-bold text-dark mb-4 text-lg">Send quote to suppliers</h3>
          <form className="space-y-4">
            <input type="text" placeholder="What item you need?" className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500"/>
            <textarea placeholder="Type more details" className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-blue-500 h-20"></textarea>
            <div className="flex gap-2">
              <input type="text" placeholder="Quantity" className="w-1/2 border border-gray-300 rounded px-3 py-2 outline-none"/>
              <select className="w-1/2 border border-gray-300 rounded px-3 py-2 outline-none bg-white">
                <option>Pcs</option>
                <option>Kg</option>
              </select>
            </div>
            <button className="bg-primary text-white w-full py-2 rounded font-medium hover:bg-blue-600 transition">Send inquiry</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default InquiryForm;