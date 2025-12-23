
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStateValue } from '../context/StateProvider';

const Checkout: React.FC = () => {
  const { state, dispatch } = useStateValue();
  const { cart, user } = state;
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    zip: '',
    country: 'USA'
  });

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = totalAmount * 0.08;
  const shipping = totalAmount > 50 ? 0 : 5.99;
  const grandTotal = totalAmount + tax + shipping;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Cart is empty");
    
    // Simulate order placement
    alert(`Order placed successfully for ${user?.name || 'Customer'}! Confirmation sent to ${user?.email || 'your email'}.`);
    dispatch({ type: 'CLEAR_CART' });
    navigate('/');
  };

  return (
    <div className="max-w-screen-xl mx-auto p-5 md:p-10">
      <h1 className="text-2xl font-bold mb-8 dark:text-white border-b border-gray-200 dark:border-zinc-700 pb-4">
        Checkout (<span className="text-blue-500">{cart.length} items</span>)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Forms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Address */}
          <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow-sm">
            <h2 className="text-xl font-bold mb-6 dark:text-white flex items-center gap-2">
              <span className="bg-amazon_blue text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Shipping Address
            </h2>
            <form onSubmit={handleOrder} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-1 dark:text-white">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={address.fullName}
                  onChange={e => setAddress({...address, fullName: e.target.value})}
                  className="w-full p-2 border border-gray-300 dark:border-zinc-700 rounded dark:bg-zinc-900 dark:text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-1 dark:text-white">Street Address</label>
                <input 
                  required
                  type="text" 
                  value={address.street}
                  onChange={e => setAddress({...address, street: e.target.value})}
                  className="w-full p-2 border border-gray-300 dark:border-zinc-700 rounded dark:bg-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 dark:text-white">City</label>
                <input 
                  required
                  type="text" 
                  value={address.city}
                  onChange={e => setAddress({...address, city: e.target.value})}
                  className="w-full p-2 border border-gray-300 dark:border-zinc-700 rounded dark:bg-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1 dark:text-white">ZIP Code</label>
                <input 
                  required
                  type="text" 
                  value={address.zip}
                  onChange={e => setAddress({...address, zip: e.target.value})}
                  className="w-full p-2 border border-gray-300 dark:border-zinc-700 rounded dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </form>
          </div>

          {/* Payment Method Mock */}
          <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow-sm">
             <h2 className="text-xl font-bold mb-6 dark:text-white flex items-center gap-2">
              <span className="bg-amazon_blue text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Payment Method
            </h2>
            <div className="flex items-center gap-4 p-4 border border-blue-200 bg-blue-50 dark:bg-zinc-700 dark:border-zinc-600 rounded">
               <i className="fa-solid fa-credit-card text-2xl text-blue-500"></i>
               <div>
                  <p className="font-bold text-sm dark:text-white">Visa ending in 4242</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Billing address same as shipping</p>
               </div>
               <button className="ml-auto text-blue-500 text-sm font-bold">Change</button>
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="space-y-4">
           <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow-sm border border-gray-200 dark:border-zinc-700">
              <button 
                onClick={handleOrder}
                className="w-full bg-amazon_yellow py-2 rounded-md font-bold shadow hover:bg-yellow-500 transition-colors mb-4"
              >
                Place your order
              </button>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 text-center mb-6">
                By placing your order, you agree to Amazon's privacy notice and conditions of use.
              </p>
              
              <h3 className="font-bold border-b dark:text-white border-gray-200 dark:border-zinc-700 pb-2 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between dark:text-gray-300">
                  <span>Items ({cart.length}):</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between dark:text-gray-300">
                  <span>Shipping & handling:</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between dark:text-gray-300">
                  <span>Estimated tax to be collected:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold text-red-700 dark:text-red-400 border-t border-gray-200 dark:border-zinc-700 mt-4 pt-4">
                <span>Order total:</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
           </div>

           <div className="bg-gray-100 dark:bg-zinc-700 p-4 rounded text-xs text-blue-500 font-medium cursor-pointer hover:underline">
              How are shipping costs calculated?
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
