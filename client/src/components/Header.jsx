import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogin = () => {
    console.log('Login with Auth0');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    console.log('Logout from Auth0');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-xl font-bold text-gray-900">FurnitureHub</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-primary-600' : 'text-gray-700'} hover:text-primary-600 transition-colors`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className={`${isActive('/products') ? 'text-primary-600' : 'text-gray-700'} hover:text-primary-600 transition-colors`}
            >
              Products
            </Link>
            {isAuthenticated && (
              <Link 
                to="/my-products" 
                className={`${isActive('/my-products') ? 'text-primary-600' : 'text-gray-700'} hover:text-primary-600 transition-colors`}
              >
                My Products
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <button 
                  onClick={handleLogin}
                  className="px-4 py-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setIsAuthenticated(true)}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white">
                    <span className="text-sm font-medium">JD</span>
                  </div>
                  <span className="text-sm text-gray-700">John Doe</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-primary-600">Home</Link>
              <Link to="/products" className="text-gray-700 hover:text-primary-600">Products</Link>
              {isAuthenticated && (
                <Link to="/my-products" className="text-gray-700 hover:text-primary-600">My Products</Link>
              )}
              {!isAuthenticated ? (
                <>
                  <button onClick={handleLogin} className="text-left text-gray-700 hover:text-primary-600">
                    Sign In
                  </button>
                  <button onClick={() => setIsAuthenticated(true)} className="text-left text-primary-600 font-medium">
                    Sign Up
                  </button>
                </>
              ) : (
                <button onClick={handleLogout} className="text-left text-red-600">
                  Sign Out
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
