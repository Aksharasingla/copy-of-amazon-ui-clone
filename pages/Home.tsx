
import React, { useState } from 'react';
import { products } from '../data';
import ProductCard from '../components/ProductCard';
import { useStateValue } from '../context/StateProvider';

const Home: React.FC = () => {
  const { state } = useStateValue();
  const { searchQuery } = state;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-screen-2xl mx-auto">
      {/* Banner */}
      <div className="relative">
        <div className="absolute w-full h-32 bg-gradient-to-t from-amazon_light_gray dark:from-zinc-900 to-transparent bottom-0 z-20" />
        <img 
          className="w-full object-cover h-[300px] md:h-[500px]" 
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg" 
          alt="Banner" 
        />
      </div>

      {/* Filter Chips */}
      <div className="flex overflow-x-auto p-4 gap-2 z-30 relative scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === cat 
              ? 'bg-amazon_blue text-white' 
              : 'bg-white dark:bg-zinc-800 dark:text-white border border-gray-300 dark:border-zinc-700 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-flow-row-dense md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 -mt-16 md:-mt-32 lg:-mt-52 mx-auto z-30 relative">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white dark:bg-zinc-800 m-5 rounded shadow">
             <i className="fa-solid fa-circle-info text-4xl text-gray-300 mb-4"></i>
             <p className="text-xl dark:text-white">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
