import React from 'react';

const Region = () => {
  const countries = [
    {name: 'Arabic Emirates', code: 'ae'},
    {name: 'Australia', code: 'au'},
    {name: 'United States', code: 'us'},
    {name: 'Russia', code: 'ru'},
    {name: 'Italy', code: 'it'},
    {name: 'Denmark', code: 'dk'},
    {name: 'France', code: 'fr'},
    {name: 'China', code: 'cn'},
    {name: 'Great Britain', code: 'gb'},
    {name: 'Germany', code: 'de'},
  ];

  return (
    <section className="container mx-auto px-4 mt-8 mb-12">
      <h3 className="text-xl font-bold mb-4">Suppliers by region</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {countries.map((country, idx) => (
          <div key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded">
             {/* Simple Flag Placeholder using image API or local */}
             <img 
               src={`https://flagcdn.com/24x18/${country.code}.png`} 
               alt={country.name} 
               className="object-cover"
             />
             <div>
               <p className="text-dark text-sm font-medium">{country.name}</p>
               <p className="text-gray-400 text-xs">shopname.{country.code}</p>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Region;