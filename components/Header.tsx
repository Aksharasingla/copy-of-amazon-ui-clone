
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStateValue } from '../context/StateProvider';

const Header: React.FC = () => {
  const { state, dispatch } = useStateValue();
  const { cart, user, darkMode, searchQuery } = state;
  const navigate = useNavigate();
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH_QUERY', query: localSearch });
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, dispatch]);

  const handleAuthentication = () => {
    if (user) {
      dispatch({ type: 'SET_USER', user: null });
      navigate('/');
    }
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 flex flex-col sm:flex-row items-center bg-amazon_blue p-3 gap-3">
      {/* Logo */}
      <Link to="/" onClick={() => setLocalSearch('')}>
        <img 
          className="w-24 object-contain mt-2 mx-5" 
          src="http://pngimg.com/uploads/amazon/amazon_PNG11.png" 
          alt="Amazon Logo"
        />
      </Link>

      {/* Search Bar */}
      <div className="flex flex-1 items-center rounded-md overflow-hidden bg-white hover:ring-2 hover:ring-amazon_yellow transition-all">
        <input 
          className="h-10 p-3 border-none flex-grow outline-none text-gray-800" 
          type="text" 
          placeholder="Search products..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
        <div className="bg-amazon_yellow p-2 px-4 cursor-pointer">
           <i className="fa-solid fa-magnifying-glass text-amazon_blue"></i>
        </div>
      </div>

      {/* Nav Options */}
      <div className="flex items-center space-x-6 text-white text-xs font-bold mx-5 whitespace-nowrap">
        <div onClick={handleAuthentication} className="cursor-pointer hover:border border-transparent hover:border-white p-1">
          <Link to={!user ? "/login" : "#"}>
            <p className="font-normal">Hello, {user ? user.name : 'Sign in'}</p>
            <p className="text-sm">Account & Lists</p>
          </Link>
        </div>

        <div className="cursor-pointer hover:border border-transparent hover:border-white p-1">
          <p className="font-normal">Returns</p>
          <p className="text-sm">& Orders</p>
        </div>

        <button 
          onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          className="flex items-center gap-1 cursor-pointer hover:text-amazon_yellow transition-colors"
        >
          <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'} text-lg`}></i>
          <span className="hidden md:inline">{darkMode ? 'Light' : 'Dark'}</span>
        </button>

        <Link to="/cart" className="flex items-center gap-1 cursor-pointer hover:border border-transparent hover:border-white p-1 relative">
          <i className="fa-solid fa-cart-shopping text-2xl text-amazon_yellow"></i>
          <span className="absolute -top-1 right-8 bg-amazon_yellow text-amazon_blue rounded-full px-1.5 text-[10px] min-w-[1.2rem] text-center">
            {cartItemCount}
          </span>
          <span className="text-sm self-end">Cart</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
