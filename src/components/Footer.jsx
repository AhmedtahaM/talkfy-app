import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-400">Talkfy</h3>
            <p className="text-gray-300">Your AI-powered language learning companion</p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              <li>
              <Link  
                  to="history"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  history
                </Link>
              </li>
              <li>
                <Link  
                  to="/about"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
              <Link  
                  to="/features"
                  className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Features
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-400">Connect With Us</h4>
            <div className="flex flex-wrap gap-2">
              <a 
                href="https://www.linkedin.com/in/ahmed-taha-mohamed-taha-82b85427a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
              >
                linkdin
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=100009566523068&mibextid=LQQJ4d" 
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
              >
                Facebook
              </a>
              <a 
                href="https://www.instagram.com/ahmedtaham002?igsh=MWE5ZTQzajNoeGg2Nw%3D%3D&utm_source=qr" 
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Talkfy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 