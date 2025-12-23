import React, { useContext, useState } from 'react';
import { FaHeart, FaRegHeart, FaChevronDown, FaChevronUp, FaStar, FaTh, FaBars, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import Subscribe from '../components/Subscribe';

// --- HELPER: Sidebar Section ---
const SidebarSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-gray-200 py-4">
      <div 
        className="flex justify-between items-center cursor-pointer mb-2" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
        {isOpen ? <FaChevronUp className="text-gray-500 text-xs" /> : <FaChevronDown className="text-gray-500 text-xs" />}
      </div>
      {isOpen && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  );
};

const ProductListPage = () => {
    const { products, searchQuery, setSearchQuery, wishlistItems, toggleWishlist } = useContext(ShopContext);
    
    // Filters State
    const [sortBy, setSortBy] = useState('recommended');
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedCondition, setSelectedCondition] = useState("All");
    const [selectedBrands, setSelectedBrands] = useState([]); 
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [priceRange, setPriceRange] = useState(2000);
    const [selectedRating, setSelectedRating] = useState(null);
    const [viewMode, setViewMode] = useState('grid'); 

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9; 

    // Data Lists
    const brandsList = ["Samsung", "Apple", "Huawei", "Pocco", "Lenovo"];
    const featuresList = ["Metallic", "Plastic cover", "8GB Ram", "Super power", "Large Memory"];

    // Handlers
    const handleBrandChange = (brand) => {
        if (selectedBrands.includes(brand)) setSelectedBrands(selectedBrands.filter(b => b !== brand)); 
        else setSelectedBrands([...selectedBrands, brand]); 
        setCurrentPage(1); 
    };

    const handleFeatureChange = (feature) => {
        if (selectedFeatures.includes(feature)) setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
        else setSelectedFeatures([...selectedFeatures, feature]);
        setCurrentPage(1);
    };

    // --- FILTER LOGIC ---
    const getFilteredProducts = () => {
        let filtered = products;

        // 1. Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        }

        // 2. Category
        if (selectedCategory !== "All") {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // 3. Condition
        if (selectedCondition === "New") filtered = filtered.filter(p => p.isNew === true);
        else if (selectedCondition === "Used") filtered = filtered.filter(p => p.isNew === false);

        // 4. Brands
        if (selectedBrands.length > 0) {
            filtered = filtered.filter(p => selectedBrands.some(brand => p.title.toLowerCase().includes(brand.toLowerCase())));
        }

        // 5. Features (Mock Logic: Search in description)
        if (selectedFeatures.length > 0) {
             // Since we don't have a features array in data, we check description
             filtered = filtered.filter(p => selectedFeatures.some(f => p.description.toLowerCase().includes(f.toLowerCase()) || p.title.toLowerCase().includes(f.toLowerCase())));
        }

        // 6. Price Range
        filtered = filtered.filter(p => p.price <= priceRange);

        // 7. Ratings
        if (selectedRating) {
            filtered = filtered.filter(p => p.rating >= selectedRating);
        }

        // 8. Sorting
        if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
        
        return filtered;
    };

    const allFilteredProducts = getFilteredProducts();

    // --- PAGINATION LOGIC ---
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = allFilteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(allFilteredProducts.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedCategory("All");
        setSelectedCondition("All");
        setSelectedBrands([]);
        setSelectedFeatures([]);
        setPriceRange(2000);
        setSelectedRating(null);
        setCurrentPage(1);
    };

    return (
        <div className="bg-gray-50 font-sans pb-10">
            {/* Breadcrumb */}
            <div className="container mx-auto px-4 max-w-6xl py-4 text-sm text-gray-500">
                <Link to="/" className="hover:text-blue-600">Home</Link> &gt; <span>Shop</span>
                {selectedCategory !== "All" && <span> &gt; {selectedCategory}</span>}
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 max-w-6xl flex flex-col lg:flex-row gap-6">

                {/* --- SIDEBAR --- */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
                          
                          {/* 1. Categories (Always Open) */}
                          <div className="pb-4">
                             <h3 className="font-bold mb-3 text-gray-800 text-sm">Categories</h3>
                             <ul className="space-y-2 text-gray-600 cursor-pointer text-sm">
                                 {["All", "Mobile accessory", "Electronics", "Smartphones", "Modern tech", "Home interiors", "Clothes and wear", "Sports and outdoor"].map(cat => (
                                     <li 
                                         key={cat} 
                                         onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                                         className={`hover:text-blue-600 transition-colors flex justify-between ${selectedCategory === cat ? 'text-blue-600 font-bold bg-blue-50 p-2 rounded' : 'p-1'}`}
                                     >
                                         {cat}
                                     </li>
                                 ))}
                             </ul>
                          </div>

                          {/* 2. Brands */}
                          <SidebarSection title="Brands">
                             {brandsList.map((brand, i) => (
                                 <label key={i} className="flex items-center gap-2 cursor-pointer">
                                     <input 
                                         type="checkbox" 
                                         checked={selectedBrands.includes(brand)}
                                         onChange={() => handleBrandChange(brand)}
                                         className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" 
                                     />
                                     <span className="text-gray-600 text-sm">{brand}</span>
                                 </label>
                             ))}
                             <span className="text-blue-600 text-xs cursor-pointer block mt-1">See all</span>
                          </SidebarSection>

                          {/* 3. Features */}
                          <SidebarSection title="Features">
                             {featuresList.map((feature, i) => (
                                 <label key={i} className="flex items-center gap-2 cursor-pointer">
                                     <input 
                                         type="checkbox" 
                                         checked={selectedFeatures.includes(feature)}
                                         onChange={() => handleFeatureChange(feature)}
                                         className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" 
                                     />
                                     <span className="text-gray-600 text-sm">{feature}</span>
                                 </label>
                             ))}
                             <span className="text-blue-600 text-xs cursor-pointer block mt-1">See all</span>
                          </SidebarSection>

                          {/* 4. Price Range */}
                          <SidebarSection title="Price range">
                             <input 
                                type="range" 
                                min="0" max="2000" 
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" 
                             />
                             <div className="flex justify-between mt-2 text-sm text-gray-600">
                                 <span>Min: $0</span>
                                 <span>Max: ${priceRange}</span>
                             </div>
                             <button className="w-full mt-3 bg-white border border-gray-200 text-blue-600 py-1 rounded text-sm hover:bg-gray-50 shadow-sm font-medium">Apply</button>
                          </SidebarSection>

                          {/* 5. Condition */}
                          <SidebarSection title="Condition">
                             <div className="space-y-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="condition" checked={selectedCondition === "All"} onChange={() => setSelectedCondition("All")} className="text-blue-600 cursor-pointer"/>
                                    <span className="text-gray-600 text-sm">Any</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="condition" checked={selectedCondition === "New"} onChange={() => setSelectedCondition("New")} className="text-blue-600 cursor-pointer"/>
                                    <span className="text-gray-600 text-sm">Brand New</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="condition" checked={selectedCondition === "Used"} onChange={() => setSelectedCondition("Used")} className="text-blue-600 cursor-pointer"/>
                                    <span className="text-gray-600 text-sm">Refurbished / Used</span>
                                </label>
                             </div>
                          </SidebarSection>

                          {/* 6. Ratings */}
                          <SidebarSection title="Ratings">
                             <div className="space-y-2">
                                {[5, 4, 3].map((star) => (
                                    <label key={star} className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedRating(star)}>
                                        <input type="checkbox" checked={selectedRating === star} readOnly className="rounded border-gray-300 text-blue-600"/>
                                        <div className="flex text-orange-400 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                i < star ? <FaStar key={i}/> : <FaRegHeart key={i} className="text-gray-300"/>
                                            ))}
                                        </div>
                                    </label>
                                ))}
                             </div>
                          </SidebarSection>

                    </div>
                </div>

                {/* --- RIGHT CONTENT --- */}
                <div className="flex-1">
                    {/* Top Bar */}
                    <div className="bg-white border border-gray-200 rounded-md p-3 mb-4 flex flex-wrap justify-between items-center gap-4">
                        <p className="text-gray-800 text-sm">
                            {allFilteredProducts.length} items found 
                        </p>
                        
                        <div className="flex items-center gap-3">
                            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                                <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100 text-gray-800' : 'text-gray-500'}`}><FaTh/></button>
                                <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-gray-100 text-gray-800' : 'text-gray-500'}`}><FaBars/></button>
                            </div>
                            <select 
                                className="border border-gray-300 rounded px-2 py-1 text-sm outline-none cursor-pointer bg-white"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="recommended">Recommended</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* --- PRODUCT GRID --- */}
                    <div className={`grid grid-cols-1 md:grid-cols-2 ${viewMode === 'list' ? 'grid-cols-1' : 'lg:grid-cols-3'} gap-6`}>
                        {currentProducts.length > 0 ? (
                            currentProducts.map((product) => (
                                viewMode === 'grid' ? (
                                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition flex flex-col group relative">
                                        <div className="h-56 flex items-center justify-center bg-white p-4 border-b border-gray-100 relative">
                                            <Link to={`/product/${product.id}`} className="block h-full w-full">
                                                <img 
                                                    src={product.image} 
                                                    alt={product.title} 
                                                    className="h-full w-full object-contain mix-blend-multiply" 
                                                />
                                            </Link>
                                            {/* HEART BUTTON */}
                                            <button 
                                                onClick={() => toggleWishlist(product.id)}
                                                className={`absolute top-3 right-3 p-2 rounded-md shadow-sm border transition z-10 ${
                                                    wishlistItems[product.id] ? 'bg-red-50 text-red-500 border-red-100' : 'bg-white text-gray-400 border-gray-200 hover:text-blue-600'
                                                }`}
                                            >
                                                {wishlistItems[product.id] ? <FaHeart /> : <FaRegHeart />}
                                            </button>
                                        </div>

                                        <div className="p-4 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                                                    <div className="flex items-center gap-1 text-xs text-orange-400 mt-1">
                                                        {[...Array(5)].map((_, i) => <FaStar key={i} className={i < Math.round(product.rating) ? "text-orange-400" : "text-gray-300"} />)}
                                                        <span className="text-gray-400 ml-1">{product.rating}</span>
                                                    </div>
                                                </div>
                                                {product.isNew && <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">New</span>}
                                            </div>
                                            
                                            <Link to={`/product/${product.id}`} className="hover:text-blue-600">
                                                <h3 className="font-medium text-gray-700 mb-2 line-clamp-2" title={product.title}>{product.title}</h3>
                                            </Link>
                                            
                                            <div className="mt-auto pt-3 flex justify-between items-center text-sm text-gray-500">
                                                <Link to={`/product/${product.id}`} className="text-blue-600 hover:underline">View Details</Link>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    // List View
                                    <div key={product.id} className="bg-white border border-gray-200 rounded-md p-4 flex flex-col md:flex-row gap-4 hover:shadow-md transition col-span-full relative">
                                            <Link to={`/product/${product.id}`} className="w-full md:w-52 h-48 flex-shrink-0 flex items-center justify-center bg-white rounded border border-gray-100 p-2">
                                                <img src={product.image} alt={product.title} className="h-full w-full object-contain mix-blend-multiply" />
                                            </Link>
                                            <div className="flex-1 flex flex-col justify-center">
                                                <h4 className="font-medium text-gray-800 text-lg mb-2">{product.title}</h4>
                                                <span className="text-xl font-bold text-gray-800 mb-2">${product.price}</span>
                                                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                                                <Link to={`/product/${product.id}`} className="text-blue-600 text-sm font-medium hover:underline">View details</Link>
                                            </div>
                                            {/* List View Heart Button */}
                                            <button 
                                                onClick={() => toggleWishlist(product.id)} 
                                                className={`absolute top-4 right-4 p-2 rounded-md border shadow-sm transition 
                                                    ${wishlistItems[product.id] ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-gray-200 text-gray-400 hover:text-blue-600'}`}
                                            >
                                                {wishlistItems[product.id] ? <FaHeart /> : <FaRegHeart />}
                                            </button>
                                    </div>
                                )
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-white rounded border border-gray-200">
                                <h3 className="text-xl text-gray-400 font-bold mb-2">No Products Found</h3>
                                <button onClick={clearFilters} className="mt-2 text-blue-600 hover:underline">Clear Filters</button>
                            </div>
                        )}
                    </div>

                    {/* --- PAGINATION --- */}
                    {totalPages > 1 && (
                        <div className="flex justify-end mt-8">
                            <div className="flex border border-gray-300 rounded-md bg-white">
                                <button 
                                    onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className={`px-3 py-2 border-r border-gray-200 hover:bg-gray-50 flex items-center ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700'}`}
                                >
                                    <FaChevronLeft className="text-xs mr-1"/> Prev
                                </button>
                                
                                {[...Array(totalPages)].map((_, index) => (
                                    <button 
                                        key={index} 
                                        onClick={() => paginate(index + 1)}
                                        className={`px-4 py-2 border-r border-gray-200 last:border-r-0 hover:bg-gray-50 font-medium ${currentPage === index + 1 ? 'bg-gray-100 text-blue-600' : 'text-gray-700'}`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                <button 
                                    onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className={`px-3 py-2 hover:bg-gray-50 flex items-center ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700'}`}
                                >
                                    Next <FaChevronRight className="text-xs ml-1"/>
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
            {/* Subscribe Component */}
            <div className="container mx-auto px-4 max-w-6xl mt-8">
                 <Subscribe />
            </div>
        </div>
    );
};

export default ProductListPage;