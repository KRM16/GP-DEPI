import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import Navbar from './Navbar';
import { User, Mail, Calendar, LogOut, Sparkles, ExternalLink } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';

export default function ProfilePage() {
  const { currentUser, githubUsername, displayName, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const isGitHub = currentUser.providerData.some((p) => p.providerId === 'github.com');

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

          {/* Portfolio Studio Action Card */}
          <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
            <div>
              <span className="text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
                PortfolioGenie Workspace
              </span>
              <h3 className="text-xl font-bold mt-1">
                Your AI Developer Portfolio Studio
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-lg">
                Automatically convert your GitHub commits, pull requests, and READMEs into an interview-winning portfolio.
              </p>
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <Link
                to="/builder"
                className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Launch AI Studio</span>
              </Link>
              {githubUsername && (
                <Link
                  to={`/portfolio/${githubUsername}`}
                  target="_blank"
                  className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <span>Live View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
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
                {(currentUser.metadata?.creationTime ? new Date(currentUser.metadata.creationTime) : null)?.toLocaleDateString('en-US', {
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
              className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors shadow-sm cursor-pointer"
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
