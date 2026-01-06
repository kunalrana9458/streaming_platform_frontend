import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import LoginModal from '../../features/auth/components/LoginModal';
import SignupModal from '../../features/auth/components/SignupModal';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSwitchToLogin = () => {
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const handleSwitchToSignup = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-8 lg:gap-12">
              <h1 className="text-red-600 text-2xl lg:text-3xl font-bold tracking-tight">STREAMIO</h1>
              
              <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                <a href="#" className="text-white hover:text-gray-300 transition text-sm font-medium">Home</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium">TV Shows</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium">Movies</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium">New & Popular</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium">My List</a>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:gap-6">
              {!searchOpen ? (
                <Search 
                  className="text-white w-5 h-5 cursor-pointer hover:text-gray-300 transition" 
                  onClick={() => setSearchOpen(true)}
                />
              ) : (
                <div className="flex items-center gap-2 bg-black/50 border border-white/20 rounded px-3 py-1.5">
                  <Search className="text-white w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent text-white text-sm outline-none w-32 lg:w-48"
                    autoFocus
                    onBlur={() => setSearchOpen(false)}
                  />
                  <X 
                    className="text-white w-4 h-4 cursor-pointer hover:text-gray-300" 
                    onClick={() => setSearchOpen(false)}
                  />
                </div>
              )}
              
              <Bell className="hidden sm:block text-white w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
              
              {user ? (
                <div className="relative">
                  <div 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-700 rounded cursor-pointer hover:from-red-700 hover:to-red-800 transition flex items-center justify-center"
                  >
                    <User className="text-white w-5 h-5" />
                  </div>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-black/95 border border-white/10 rounded-lg shadow-xl py-2">
                      <div className="px-4 py-2 border-b border-white/10">
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-gray-400 text-xs">{user.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-white hover:bg-white/10 transition text-sm"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setLoginOpen(true)}
                  className="hidden sm:block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition"
                >
                  Login
                </button>
              )}

              <button 
                className="lg:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-white/10">
              <div className="flex flex-col gap-3">
                <a href="#" className="text-white hover:text-gray-300 transition text-sm font-medium py-2">Home</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium py-2">TV Shows</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium py-2">Movies</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium py-2">New & Popular</a>
                <a href="#" className="text-gray-300 hover:text-white transition text-sm font-medium py-2">My List</a>
                {!user && (
                  <button
                    onClick={() => setLoginOpen(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition mt-2"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      <LoginModal 
        isOpen={loginOpen} 
        onClose={() => setLoginOpen(false)}
        onSwitchToSignup={handleSwitchToSignup}
      />
      
      <SignupModal 
        isOpen={signupOpen} 
        onClose={() => setSignupOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </>
  );
};

export default Navbar;