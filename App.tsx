
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import ProductDetail from './pages/ProductDetail';
import { StateProvider } from './context/StateProvider';

const App: React.FC = () => {
  return (
    <StateProvider>
      <Router>
        <div className="min-h-screen">
          <Routes>
            {/* Routes with Header */}
            <Route path="/" element={<><Header /><Home /></>} />
            <Route path="/cart" element={<><Header /><Cart /></>} />
            <Route path="/checkout" element={<><Header /><Checkout /></>} />
            <Route path="/product/:id" element={<><Header /><ProductDetail /></>} />
            
            {/* Routes without Header */}
            <Route path="/login" element={<Login />} />
          </Routes>
          
          <footer className="bg-amazon_blue-light text-white p-10 text-center mt-auto border-t border-gray-700">
             <div className="flex flex-col items-center">
                <img 
                  className="w-20 object-contain mb-5 grayscale brightness-200" 
                  src="http://pngimg.com/uploads/amazon/amazon_PNG11.png" 
                  alt="Amazon Logo"
                />
                <p className="text-xs text-gray-400">© 1996-2024, Amazon.com, Inc. or its affiliates</p>
                <div className="flex gap-4 mt-4 text-xs">
                  <span className="cursor-pointer hover:underline">Conditions of Use</span>
                  <span className="cursor-pointer hover:underline">Privacy Notice</span>
                  <span className="cursor-pointer hover:underline">Interest-Based Ads</span>
                </div>
             </div>
          </footer>
        </div>
      </Router>
    </StateProvider>
  );
};

export default App;
