
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data';
import { useStateValue } from '../context/StateProvider';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dispatch } = useStateValue();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/" className="text-blue-500 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', item: product });
  };

  return (
    <div className="max-w-screen-xl mx-auto p-5 md:p-10">
      <div className="flex flex-col md:flex-row bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden">
        {/* Left: Image */}
        <div className="md:w-1/2 p-10 bg-white">
          <img src={product.image} alt={product.title} className="w-full h-[400px] object-contain" />
        </div>

        {/* Right: Info */}
        <div className="md:w-1/2 p-8 flex flex-col">
          <h1 className="text-3xl font-bold mb-4 dark:text-white">{product.title}</h1>
          
          <div className="flex items-center gap-1 mb-4">
            {Array(product.rating).fill(0).map((_, i) => (
              <i key={i} className="fa-solid fa-star text-amazon_yellow text-lg"></i>
            ))}
            <span className="text-sm text-blue-500 ml-2 hover:underline cursor-pointer">1,234 ratings</span>
          </div>

          <div className="border-t border-b border-gray-200 dark:border-zinc-700 py-4 mb-6">
            <p className="text-2xl font-bold dark:text-white">${product.price}</p>
            <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">Free shipping on orders over $25</p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold mb-2 dark:text-white text-lg">About this item</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-auto">
            <button 
              onClick={addToCart}
              className="w-full bg-amazon_yellow border border-yellow-500 rounded-md py-3 font-bold text-lg shadow hover:bg-yellow-500 transition-colors"
            >
              Add to Cart
            </button>
            <button className="w-full mt-3 bg-orange-400 border border-orange-500 rounded-md py-3 font-bold text-lg shadow hover:bg-orange-500 transition-colors text-white">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
