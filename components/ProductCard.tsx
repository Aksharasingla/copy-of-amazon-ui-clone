
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useStateValue } from '../context/StateProvider';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { dispatch } = useStateValue();

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', item: product });
  };

  return (
    <div className="relative flex flex-col m-5 bg-white dark:bg-zinc-800 z-30 p-10 rounded shadow-sm hover:shadow-lg transition-shadow">
      <p className="absolute top-2 right-2 text-xs italic text-gray-400">{product.category}</p>
      
      <img src={product.image} alt={product.title} className="h-52 w-full object-contain mb-5" />

      <h4 className="my-3 font-medium line-clamp-2 dark:text-white h-12">{product.title}</h4>

      <div className="flex mb-1">
        {Array(product.rating).fill(0).map((_, i) => (
          <i key={i} className="fa-solid fa-star text-amazon_yellow text-xs"></i>
        ))}
      </div>

      <p className="text-xs my-2 line-clamp-2 text-gray-600 dark:text-gray-300">{product.description}</p>

      <div className="mb-5 font-bold dark:text-white">
        ${product.price}
      </div>

      <div className="flex flex-col gap-2">
        <Link to={`/product/${product.id}`} className="text-center text-xs text-blue-600 dark:text-blue-400 hover:underline">
          View Details
        </Link>
        <button 
          onClick={addToCart}
          className="mt-auto bg-amazon_yellow border border-yellow-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 active:from-yellow-500 p-2 text-sm font-bold shadow-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
