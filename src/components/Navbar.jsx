import React, { useEffect, useState } from 'react';
import { Code2, User, LogOut, Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [displayName, setDisplayName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // جلب اسم المستخدم (خاصة لو مسجل بـ GitHub)
  useEffect(() => {
    if (currentUser) {
      const screenName = currentUser.reloadUserInfo?.screenName;
      if (screenName) {
        setDisplayName(screenName);
        return;
      }
      const ghProvider = currentUser.providerData?.find(p => p.providerId === 'github.com');
      if (ghProvider?.displayName) {
        setDisplayName(ghProvider.displayName);
        return;
      }
      setDisplayName(currentUser.displayName || currentUser.email?.split('@')[0] || 'Developer');
    } else {
      setDisplayName('');
    }
  }, [currentUser]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  // التعامل مع النزول للسكشن سواء من الصفحة الرئيسية أو من صفحة أخرى
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="h-1 bg-blue-600 w-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-[#0f172a] flex items-center justify-center shadow-sm">
              <span className="text-white font-black text-sm tracking-tighter">
                P<span className="text-amber-400">G</span>
              </span>
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0f172a]">
              Portfolio<span className="text-amber-500">Genie</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="/#features" 
              onClick={(e) => scrollToSection(e, 'features')}
              className="text-sm font-medium text-slate-600 hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              Features
            </a>
            <a 
              href="/#how-it-works" 
              onClick={(e) => scrollToSection(e, 'how-it-works')}
              className="text-sm font-medium text-slate-600 hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              How It Works
            </a>
            <Link 
              to="/templates" 
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/templates' 
                  ? 'text-amber-600 font-bold' 
                  : 'text-slate-600 hover:text-[#0f172a]'
              }`}
            >
              Templates
            </Link>
            <Link 
              to="/builder" 
              className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                location.pathname === '/builder' 
                  ? 'text-amber-600 font-bold' 
                  : 'text-slate-600 hover:text-[#0f172a]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span>AI Studio</span>
            </Link>
            <Link 
              to="/pricing" 
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/pricing' 
                  ? 'text-amber-600 font-bold' 
                  : 'text-slate-600 hover:text-[#0f172a]'
              }`}
            >
              Pricing
            </Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {currentUser ? (
              <>
                <Link 
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  {currentUser.photoURL ? (
                    <img 
                      src={currentUser.photoURL} 
                      alt="Profile" 
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#0f172a] flex items-center justify-center">
                      <User className="w-4 h-4 text-amber-400" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-slate-700">
                    {displayName || 'Profile'}
                  </span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-medium px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link 
                  to="/login"
                  className="bg-[#0f172a] hover:bg-slate-800 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span>Sign In</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            {currentUser && (
              <Link to="/profile" className="p-1 rounded-full bg-slate-100">
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profile" className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <User className="w-5 h-5 text-slate-700" />
                )}
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            <a 
              href="/#features" 
              onClick={(e) => scrollToSection(e, 'features')}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              Features
            </a>
            <a 
              href="/#how-it-works" 
              onClick={(e) => scrollToSection(e, 'how-it-works')}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              How It Works
            </a>
            <Link 
              to="/templates"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                location.pathname === '/templates' ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Templates
            </Link>
            <Link 
              to="/builder"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center justify-between ${
                location.pathname === '/builder' ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>AI Studio</span>
              <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.5 rounded">NEW</span>
            </Link>
            <Link 
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                location.pathname === '/pricing' ? 'bg-amber-50 text-amber-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Pricing
            </Link>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {currentUser ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-lg bg-slate-100 font-medium text-sm text-slate-800"
                >
                  My Developer Profile ({displayName || 'User'})
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center py-2.5 rounded-lg bg-rose-50 text-rose-700 font-medium text-sm flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-lg bg-[#0f172a] text-white font-medium text-sm"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-sm"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
