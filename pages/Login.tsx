
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStateValue } from '../context/StateProvider';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch } = useStateValue();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const signIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill in all fields");
    
    // Mock login logic
    const mockUser = { email, name: email.split('@')[0] };
    dispatch({ type: 'SET_USER', user: mockUser });
    navigate('/');
  };

  const register = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) return alert("Please fill in all fields");

    // Mock register logic
    const mockUser = { email, name };
    dispatch({ type: 'SET_USER', user: mockUser });
    navigate('/');
  };

  return (
    <div className="bg-white dark:bg-zinc-900 h-screen flex flex-col items-center p-5">
      <Link to="/">
        <img 
          className="w-24 object-contain my-5" 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png" 
          alt="Amazon Logo"
        />
      </Link>

      <div className="w-full max-w-[350px] flex flex-col border border-gray-300 dark:border-zinc-700 rounded-lg p-6 bg-white dark:bg-zinc-800">
        <h1 className="text-3xl font-medium mb-5 dark:text-white">
          {isRegistering ? 'Create Account' : 'Sign-In'}
        </h1>

        <form className="flex flex-col space-y-3">
          {isRegistering && (
            <div>
              <label className="text-sm font-bold dark:text-gray-200">Your Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full h-8 px-2 border border-gray-400 rounded focus:border-amazon_yellow outline-none dark:bg-zinc-700 dark:text-white"
              />
            </div>
          )}
          
          <div>
            <label className="text-sm font-bold dark:text-gray-200">E-mail</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full h-8 px-2 border border-gray-400 rounded focus:border-amazon_yellow outline-none dark:bg-zinc-700 dark:text-white"
            />
          </div>

          <div>
            <label className="text-sm font-bold dark:text-gray-200">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="w-full h-8 px-2 border border-gray-400 rounded focus:border-amazon_yellow outline-none dark:bg-zinc-700 dark:text-white"
            />
          </div>

          <button 
            type="submit" 
            onClick={isRegistering ? register : signIn}
            className="w-full bg-amazon_yellow py-1.5 rounded-sm border border-yellow-500 shadow-sm font-medium mt-2 hover:bg-yellow-500 transition-colors"
          >
            {isRegistering ? 'Continue' : 'Sign In'}
          </button>
        </form>

        <p className="text-xs mt-4 dark:text-gray-400">
          By continuing, you agree to Amazon's Conditions of Use and Privacy Notice.
        </p>

        {!isRegistering && (
          <div className="mt-8">
            <div className="relative flex py-4 items-center">
              <div className="flex-grow border-t border-gray-300 dark:border-zinc-700"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-xs">New to Amazon?</span>
              <div className="flex-grow border-t border-gray-300 dark:border-zinc-700"></div>
            </div>
            <button 
              onClick={() => setIsRegistering(true)}
              className="w-full bg-gray-100 hover:bg-gray-200 border border-gray-300 dark:border-zinc-700 dark:bg-zinc-700 dark:text-white py-1.5 rounded-sm shadow-sm transition-colors"
            >
              Create your Amazon account
            </button>
          </div>
        )}

        {isRegistering && (
          <p className="text-xs mt-6 dark:text-gray-400">
            Already have an account? <button onClick={() => setIsRegistering(false)} className="text-blue-600 hover:underline">Sign In</button>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
