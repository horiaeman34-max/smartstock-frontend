import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-black p-4 relative overflow-hidden">
      
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-purple-600 rounded-full blur-[120px] opacity-20"></div>

      <div className="max-w-md w-full backdrop-blur-xl bg-white/5 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-10 border border-white/10 relative z-10">
        
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">
            SmartStock V7
          </div>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
            {isLogin ? 'Elevate Your Flow' : 'Start Your Journey'}
          </h2>
          <p className="text-gray-400 text-sm">
            {isLogin 
              ? 'Enter your credentials to access your inventory sanctuary.' 
              : 'Empower your business with the next generation of stock management.'}
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400 ml-1">FULL NAME</label>
              <input 
                type="text" 
                required
                className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-gray-600"
                placeholder="Haseeb"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 ml-1">EMAIL ADDRESS</label>
            <input 
              type="email" 
              required
              className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-gray-600"
              placeholder="name@smartstock.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 ml-1">PASSWORD</label>
            <input 
              type="password" 
              required
              className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 placeholder:text-gray-600"
              placeholder="••••••••"
            />
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot Password?</button>
            </div>
          )}

          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-blue-900/20 transform hover:-translate-y-1 active:scale-95">
            {isLogin ? 'Sign In Now' : 'Create My Account'}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500">
            {isLogin ? "New to the platform?" : "Already a member?"}
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-blue-400 hover:text-blue-300 font-bold transition-all underline-offset-4 hover:underline"
            >
              {isLogin ? 'Join Us' : 'Login Here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;