import React, { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import Navbar from './Navbar';
import { User, Mail, Calendar, LogOut } from 'lucide-react';

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.1 9 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3 .17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function ProfilePage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [githubUsername, setGithubUsername] = useState('');
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('فشل تسجيل الخروج:', error);
    }
  };

  // جلب GitHub username من GitHub API
  useEffect(() => {
    const fetchGithubUsername = async () => {
      if (currentUser) {
        const providerData = currentUser.providerData[0];
        
        if (providerData && providerData.providerId === 'github.com') {
          try {
            // GitHub user ID من Firebase
            const githubUserId = providerData.uid;
            
            // استدعاء GitHub API العام (لا يحتاج token)
            const response = await fetch(`https://api.github.com/user/${githubUserId}`);
            const data = await response.json();
            
            if (data.login) {
              setGithubUsername(data.login);
            } else {
              // Fallback: استخدم الجزء الأول من الإيميل
              setGithubUsername(currentUser.email?.split('@')[0] || 'Developer');
            }
          } catch (error) {
            console.error('فشل جلب GitHub username:', error);
            setGithubUsername(currentUser.email?.split('@')[0] || 'Developer');
          }
        } else {
          // مش مسجل بـ GitHub
          setGithubUsername(currentUser.displayName || currentUser.email?.split('@')[0] || 'Developer');
        }
      }
      setLoading(false);
    };

    fetchGithubUsername();
  }, [currentUser]);

  if (!currentUser) {
    return <Navigate to="/login" replace />;

  }

  const providerId = currentUser.providerData[0]?.providerId;
  const isGitHub = providerId === 'github.com';
  const displayName = loading ? 'Loading...' : githubUsername;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-200">
            {currentUser.photoURL ? (
              <img 
                src={currentUser.photoURL} 
                alt="Profile" 
                className="w-24 h-24 rounded-full object-cover border-4 border-amber-400"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-[#0f172a] flex items-center justify-center">
                <User className="w-12 h-12 text-amber-400" />
              </div>
            )}
            
            <div>
              <h1 className="text-3xl font-bold text-[#0f172a]">
                {displayName}
              </h1>
              <p className="text-slate-600 mt-1 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {currentUser.email}
              </p>
              {isGitHub && (
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
                  <GithubIcon className="w-4 h-4" />
                  Connected via GitHub
                </div>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-900">Email Address</h3>
              </div>
              <p className="text-slate-700 font-mono text-sm">{currentUser.email}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-900">Member Since</h3>
              </div>
              <p className="text-slate-700">
                {new Date(currentUser.metadata.creationTime).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>

            {isGitHub && (
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <GithubIcon className="w-5 h-5 text-slate-600" />
                  <h3 className="font-semibold text-slate-900">GitHub Account</h3>
                </div>
                <p className="text-slate-700 font-mono text-sm">
                  {githubUsername}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Connected via OAuth
                </p>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <div className="pt-6 border-t border-slate-200">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors shadow-sm"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}