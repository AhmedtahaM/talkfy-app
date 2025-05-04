import './App.css'
import Transcription from './components/Transcription';
import Navbar from './components/Navbar';
import LoginPage from './components/login';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import UserTexts from './components/history/history';
import Register from './pages/registration/registration';
import Footer from './components/Footer';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Features from './pages/Features';
import GuestTranscription from './components/GuestTranscription';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('authToken', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <div className="flex-grow bg-gradient-to-br from-gray-900 to-blue-900 pt-16">
          <Routes>
            <Route 
              path="/login" 
              element={!isAuthenticated ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} 
            />
            <Route 
              path="/Register" 
              element={!isAuthenticated ? <Register/> : <Navigate to="/login"  />} 
            />
            <Route 
              path="/" 
              element={isAuthenticated ? <Transcription /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/history" 
              element={isAuthenticated ? <UserTexts /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/about" 
              element={isAuthenticated ? <About /> : <Navigate to="/login" />} 
            />
            
            <Route 
              path="/features" 
              element={isAuthenticated ? <Features /> : <Navigate to="/login" />} 
            />
            <Route 
              path="*" 
              element={<NotFound />} 
            />
            <Route 
              path="/GuestTranscription" 
              element={<GuestTranscription />} 
            />
            <Route 
              path="/guest-transcription" 
              element={<GuestTranscription />} 
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
