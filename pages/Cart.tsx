
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStateValue } from '../context/StateProvider';

const Cart: React.FC = () => {
  const { state, dispatch } = useStateValue();
  const { cart } = state;
  const navigate = useNavigate();

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const removeFromCart = (id: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', id, quantity });
  };

  return (
    <div className="flex flex-col lg:flex-row p-5 max-w-screen-2xl mx-auto gap-5">
      {/* Left: Cart Items */}
      <div className="flex-grow bg-white dark:bg-zinc-800 p-5 rounded-sm shadow-sm">
        <div className="border-b border-gray-200 dark:border-zinc-700 pb-2 mb-5">
          <h1 className="text-3xl font-medium dark:text-white">Shopping Cart</h1>
          <p className="text-xs text-blue-600 cursor-pointer hover:underline mt-1">Deselect all items</p>
        </div>

        {cart.length === 0 ? (
          <div className="py-10 text-center">
            <h2 className="text-xl mb-4 dark:text-white">Your Amazon Cart is empty.</h2>
            <Link to="/" className="bg-amazon_yellow px-6 py-2 rounded-md font-bold text-sm shadow">
              Shop today's deals
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row border-b border-gray-100 dark:border-zinc-700 pb-6 gap-6">
                <img src={item.image} alt={item.title} className="w-44 h-44 object-contain mx-auto sm:mx-0" />
                <div className="flex flex-col flex-1">
                  <h2 className="text-xl font-medium dark:text-white line-clamp-1">{item.title}</h2>
                  <p className="text-green-600 text-xs my-1 font-bold">In Stock</p>
                  <p className="text-xs text-gray-500 mb-2">Eligible for FREE Shipping</p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="flex items-center border border-gray-300 dark:border-zinc-600 rounded bg-gray-50 dark:bg-zinc-700">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-200 dark:hover:bg-zinc-600 dark:text-white"
                      >-</button>
                      <span className="px-4 py-1 text-sm dark:text-white font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-200 dark:hover:bg-zinc-600 dark:text-white"
                      >+</button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-blue-600 hover:underline dark:text-blue-400"
                    >Delete</button>
                    <button className="text-xs text-blue-600 hover:underline dark:text-blue-400">Save for later</button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: Subtotal */}
      <div className="flex flex-col bg-white dark:bg-zinc-800 p-5 min-w-[300px] h-fit shadow-sm rounded-sm">
        <p className="text-lg dark:text-white mb-4">
          Subtotal ({totalItems} items): <span className="font-bold">${totalAmount.toFixed(2)}</span>
        </p>
        <div className="flex items-center gap-2 mb-4">
          <input type="checkbox" className="w-4 h-4 cursor-pointer" />
          <span className="text-xs dark:text-gray-300">This order contains a gift</span>
        </div>
        <button 
          disabled={cart.length === 0}
          onClick={() => navigate('/checkout')}
          className={`w-full py-2 rounded-md font-bold text-sm shadow transition-colors ${
            cart.length === 0 
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
            : 'bg-amazon_yellow hover:bg-yellow-500'
          }`}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
