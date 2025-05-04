import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGetStarted = () => {
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="fixed w-full top-0 right-0 left-0 bg-gray-800/90 backdrop-blur-sm shadow-lg z-50 border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left side - Logo and Nav Links */}
          <div className="flex items-center ">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-blue-400"><Link to="/">Talkfy</Link></span>
            </div>
            {isAuthenticated && (
              <div className="hidden sm:ml-6 sm:flex  sm:space-x-4">
                <Link  
                  to="/history"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  history
                </Link>
                <Link
                  to="/features"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Features
                </Link>
                <Link  
                  to="/about"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </Link>
              </div>
            )}
          </div>

          {/* Right side - Auth Buttons */}
          <div className="flex items-center">
            <div className="hidden sm:ml-6 sm:flex sm:items-center">
              {isAuthenticated ? (
                <button
                  onClick={onLogout}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Logout
                </button>
              ) : (
                <>
                <Link  
                  to="/GuestTranscription"
                  className="text-gray-300 text-center hover:bg-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                Guest
                </Link>
                <button 
                  onClick={handleGetStarted}
                  className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-700 hover:via-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl group"
                >
                  <span className="relative z-10 flex items-center">
                    <span className="mr-2">🚀</span>
                    Get Started
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button></>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="ml-4 flex items-center sm:hidden">
              <button 
                onClick={toggleMobileMenu}
                type="button" 
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-blue-400 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-gray-800/95 backdrop-blur-sm">
          <div className="pt-2 pb-3 px-2 space-y-1">
            {isAuthenticated ? (
              <>
                <Link  
                  to="/history"
                  className="text-gray-300 hover:bg-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                  history
                </Link>
                <Link
                  to="/features"
                  className="text-gray-300 hover:bg-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                  Features
                </Link>
                <Link  
                  to="/about"
                  className="text-gray-300 hover:bg-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                  About
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left bg-gradient-to-r text-center from-red-600 to-red-700 text-white px-3 py-2 rounded-md text-base font-medium mt-2"
                >
                  Logout
                </button>
              </>
            ) : (<>
            <Link  
                  to="/GuestTranscription"
                  className="text-gray-300 hover:bg-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                  history
                </Link>
              <button 
                onClick={() => {
                  handleGetStarted();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-md text-base font-medium"
              >
                <span className="flex items-center">
                  <span className="mr-2">🚀</span>
                  Get Started
                </span>
              </button>   
              
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;