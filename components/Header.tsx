
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Header: React.FC = () => {
  const location = useLocation();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/">
          <Logo className="h-16" />
        </Link>
        
        <nav className="flex items-center space-x-8">
          <Link 
            to="/" 
            className={`text-sm font-semibold tracking-wide transition-colors ${location.pathname === '/' ? 'text-itlu-green border-b-2 border-itlu-green' : 'text-gray-600 hover:text-itlu-orange'}`}
          >
            HOME
          </Link>
          <Link 
            to="/menu" 
            className={`text-sm font-semibold tracking-wide transition-colors ${location.pathname === '/menu' ? 'text-itlu-green border-b-2 border-itlu-green' : 'text-gray-600 hover:text-itlu-orange'}`}
          >
            MENU
          </Link>
          <Link 
            to="/menu" 
            className="hidden md:block bg-itlu-gradient text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform"
          >
            GRAND OPENING MENU
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
