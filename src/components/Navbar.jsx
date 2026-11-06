import React, { useEffect, useState } from 'react';
import { Code2, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.1 9 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3 .17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');

  // جلب اسم المستخدم (خاصة لو مسجل بـ GitHub)
  useEffect(() => {
    if (currentUser) {
      const providerId = currentUser.providerData[0]?.providerId;
      const isGitHub = providerId === 'github.com';

      if (isGitHub) {
        // محاولة جلب GitHub username من API
        const fetchGithubUsername = async () => {
          try {
            const githubUserId = currentUser.providerData[0].uid;
            const response = await fetch(`https://api.github.com/user/${githubUserId}`);
            const data = await response.json();
            if (data.login) {
              setDisplayName(data.login);
            } else {
              setDisplayName(currentUser.displayName || currentUser.email?.split('@')[0] || 'Developer');
            }
          } catch (error) {
            setDisplayName(currentUser.displayName || currentUser.email?.split('@')[0] || 'Developer');
          }
        };
        fetchGithubUsername();
      } else {
        setDisplayName(currentUser.displayName || currentUser.email?.split('@')[0] || 'Developer');
      }
    } else {
      setDisplayName('');
    }
  }, [currentUser]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('فشل تسجيل الخروج:', error);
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

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#templates" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Templates</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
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
                  <span className="text-sm font-medium text-slate-700 hidden sm:block">
                    {displayName}
                  </span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:block">Logout</span>
                </button>
              </>
            ) : (
              <Link 
                to="/login"
                className="bg-[#0f172a] hover:bg-slate-800 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}