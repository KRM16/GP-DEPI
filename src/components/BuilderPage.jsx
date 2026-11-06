import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Navbar from './Navbar';
import { useAuth } from '../AuthContext';
import { fetchGitHubProfile, fetchGitHubRepos } from '../services/githubService';
import { generateFullPortfolio, askAiCopilot } from '../services/aiService';
import { 
  Sparkles, 
  GitFork, 
  Star, 
  Check, 
  ArrowRight, 
  RefreshCw, 
  ExternalLink, 
  Bot, 
  Send, 
  FolderGit2, 
  Sliders, 
  Eye, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { ALL_TEMPLATES } from './TemplatesPage';

export default function BuilderPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryTemplate = searchParams.get('template');

  // Detect username from current authenticated session
  const getInitialUser = () => {
    if (currentUser) {
      if (currentUser.reloadUserInfo?.screenName) {
        return currentUser.reloadUserInfo.screenName;
      }
      const ghProvider = currentUser.providerData?.find(p => p.providerId === 'github.com');
      if (ghProvider?.displayName) return ghProvider.displayName;
      if (currentUser.displayName) return currentUser.displayName;
      if (currentUser.email) return currentUser.email.split('@')[0];
    }
    return '';
  };

  // State
  const [username, setUsername] = useState(getInitialUser());
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [selectedRepoIds, setSelectedRepoIds] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(queryTemplate || 'bento-architect');
  const [primaryRole, setPrimaryRole] = useState('Full-Stack Engineer');

  // AI Pipeline states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [generatedPortfolio, setGeneratedPortfolio] = useState(null);

  // AI Copilot state
  const [chatMessages, setChatMessages] = useState([
    { 
      sender: 'ai', 
      text: 'Hi! I am your PortfolioGenie AI Copilot. Once we fetch your repos, I will synthesize your real GitHub data into STAR format. You can also ask me to adjust your bio or tone anytime!' 
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Sync template from URL query param if changed
  useEffect(() => {
    if (queryTemplate) {
      setSelectedTemplate(queryTemplate);
    }
  }, [queryTemplate]);

  // Sync username if currentUser loads later
  useEffect(() => {
    if (currentUser && !username) {
      const detected = getInitialUser();
      if (detected) {
        setUsername(detected);
        handleFetchGithub(detected);
      }
    }
  }, [currentUser]);

  // Initial fetch on mount if username exists
  useEffect(() => {
    if (username) {
      handleFetchGithub(username);
    }
  }, []);

  const handleFetchGithub = async (userToFetch) => {
    const targetUser = (userToFetch || username || '').trim();
    if (!targetUser) {
      setProfileError('Please enter a GitHub username to inspect.');
      return;
    }

    setProfileError('');
    setLoadingProfile(true);
    setProfile(null);
    setRepos([]);
    setSelectedRepoIds([]);
    setGeneratedPortfolio(null);

    try {
      const prof = await fetchGitHubProfile(targetUser);
      setProfile(prof);

      const userRepos = await fetchGitHubRepos(targetUser);
      setRepos(userRepos);

      // Select up to top 3 real repos if any exist
      if (userRepos && userRepos.length > 0) {
        setSelectedRepoIds(userRepos.slice(0, 3).map(r => r.id));
      }
    } catch (err) {
      console.error(err);
      setProfileError(err.message || 'Error connecting to GitHub API');
    } finally {
      setLoadingProfile(false);
    }
  };

  const toggleRepoSelection = (id) => {
    if (selectedRepoIds.includes(id)) {
      setSelectedRepoIds(selectedRepoIds.filter(item => item !== id));
    } else {
      if (selectedRepoIds.length >= 4) {
        alert('You can select up to 4 showcase projects for optimal recruiter readability.');
        return;
      }
      setSelectedRepoIds([...selectedRepoIds, id]);
    }
  };

  const handleRunAiPipeline = async () => {
    if (!profile) return;
    setIsGenerating(true);
    setGenerationStep(1);

    const selectedRepos = repos.filter(r => selectedRepoIds.includes(r.id));

    try {
      await new Promise(r => setTimeout(r, 450));
      setGenerationStep(2);

      await new Promise(r => setTimeout(r, 550));
      setGenerationStep(3);

      const portfolio = await generateFullPortfolio({
        profile,
        selectedRepos,
        template: selectedTemplate,
        primaryRole
      });

      setGenerationStep(4);
      await new Promise(r => setTimeout(r, 350));

      setGeneratedPortfolio(portfolio);

      // Save to localStorage
      localStorage.setItem(`pg_portfolio_${portfolio.developer.username}`, JSON.stringify(portfolio));
      localStorage.setItem('pg_latest_portfolio', JSON.stringify(portfolio));

      const chosenTmpl = ALL_TEMPLATES.find(t => t.id === selectedTemplate)?.title || selectedTemplate;
      setChatMessages(prev => [
        ...prev,
        { 
          sender: 'ai', 
          text: `🎉 Portfolio built with "${chosenTmpl}" layout using real GitHub data from @${profile.login}! You can preview it live or ask me to tweak anything.` 
        }
      ]);
    } catch (err) {
      console.error('Generation failed:', err);
      alert('Error generating portfolio. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendCopilot = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !generatedPortfolio || chatLoading) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await askAiCopilot({
        message: userText,
        currentPortfolio: generatedPortfolio
      });

      if (response.newBio) {
        const updated = {
          ...generatedPortfolio,
          developer: { ...generatedPortfolio.developer, bio: response.newBio }
        };
        setGeneratedPortfolio(updated);
        localStorage.setItem(`pg_portfolio_${updated.developer.username}`, JSON.stringify(updated));
      }

      if (response.newRole) {
        const updated = {
          ...generatedPortfolio,
          developer: { ...generatedPortfolio.developer, role: response.newRole }
        };
        setGeneratedPortfolio(updated);
        localStorage.setItem(`pg_portfolio_${updated.developer.username}`, JSON.stringify(updated));
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: response.reply }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { sender: 'ai', text: 'Error processing request. Please try again.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Builder Sub-Header */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0f172a] text-amber-400 flex items-center justify-center font-bold text-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
              PortfolioGenie AI Studio
            </h1>
            <p className="text-xs text-slate-500">
              Transforming authentic GitHub repositories into structured engineering portfolios
            </p>
          </div>
        </div>

        {generatedPortfolio && (
          <div className="flex items-center gap-3">
            <Link
              to={`/portfolio/${generatedPortfolio.developer.username}`}
              target="_blank"
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Live Portfolio</span>
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </Link>
          </div>
        )}
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Configuration & Repos Selection */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* GitHub Account Selector Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <FolderGit2 className="w-4 h-4 text-slate-700" />
                1. Target GitHub Account
              </span>
              <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
                ● GitHub Live API
              </span>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleFetchGithub(username);
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">github.com/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="enter your GitHub username"
                  className="w-full pl-28 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm font-mono text-slate-900 outline-none transition"
                />
              </div>
              <button
                type="submit"
                disabled={loadingProfile}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingProfile ? 'animate-spin' : ''}`} />
                <span>Fetch Repos</span>
              </button>
            </form>

            {profileError && (
              <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            {/* Real Profile Display */}
            {profile && (
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
                <img 
                  src={profile.avatar_url} 
                  alt={profile.name} 
                  className="w-12 h-12 rounded-full border-2 border-slate-200 object-cover bg-slate-100 shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate flex items-center gap-2">
                    <span>{profile.name}</span>
                    <span className="text-xs font-normal text-slate-400 font-mono">@{profile.login}</span>
                  </h4>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {profile.bio || 'No GitHub bio set'}
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-slate-500 shrink-0">
                  <span>{profile.public_repos} repos</span>
                </div>
              </div>
            )}
          </div>

          {/* Repos Selection Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-slate-700" />
                2. Select Showcase Projects ({selectedRepoIds.length} selected)
              </span>
              <span className="text-xs text-slate-400">Up to 4 projects</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Real repositories fetched from your GitHub account to showcase in your portfolio.
            </p>

            {loadingProfile ? (
              <div className="py-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-amber-500" />
                <span>Fetching real repositories from GitHub...</span>
              </div>
            ) : repos.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-50 text-center text-xs text-slate-500 border border-dashed border-slate-200">
                {profile ? (
                  <p>No public repositories found for @{profile.login} on GitHub.</p>
                ) : (
                  <p>Please enter your GitHub username above and click "Fetch Repos".</p>
                )}
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {repos.map((repo) => {
                  const isSelected = selectedRepoIds.includes(repo.id);
                  return (
                    <div
                      key={repo.id}
                      onClick={() => toggleRepoSelection(repo.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected 
                          ? 'border-amber-400 bg-amber-50/40 shadow-xs' 
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isSelected ? 'bg-amber-400 border-amber-500 text-slate-950' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-slate-900 font-mono truncate">
                              {repo.name}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                              {repo.language}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {repo.description || 'No description provided on GitHub'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3 h-3 text-slate-400" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Template & Target Role Selection */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block mb-3">
              3. Target Role &amp; Layout Template
            </span>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Target Engineering Specialty
                </label>
                <select
                  value={primaryRole}
                  onChange={(e) => setPrimaryRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white outline-none focus:border-blue-500"
                >
                  <option value="Full-Stack Engineer">Full-Stack Engineer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Mobile Developer">Mobile Developer</option>
                  <option value="AI / ML Engineer">AI / ML Engineer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Portfolio Template
                </label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white outline-none focus:border-blue-500"
                >
                  {ALL_TEMPLATES.map((tmpl) => (
                    <option key={tmpl.id} value={tmpl.id}>
                      {tmpl.title} ({tmpl.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Run AI Synthesis CTA Button */}
            <button
              type="button"
              onClick={handleRunAiPipeline}
              disabled={isGenerating || !profile}
              className="w-full py-4 px-6 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>
                {isGenerating 
                  ? 'Synthesizing STAR Case Studies...' 
                  : `Generate Portfolio for @${profile ? profile.login : ''}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* AI Generation Progress Card */}
          {isGenerating && (
            <div className="bg-[#0f172a] text-white rounded-2xl p-6 shadow-xl space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-amber-400 font-bold">pipeline: repo-parser-v2.1 --analyze</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  AI Synthesizing
                </span>
              </div>
              <p className={generationStep >= 1 ? 'text-slate-300' : 'text-slate-600'}>
                [1/3] Reading profile data and GitHub avatar for @{profile.login}...
              </p>
              <p className={generationStep >= 2 ? 'text-slate-300' : 'text-slate-600'}>
                [2/3] Analyzing selected repositories and primary languages...
              </p>
              <p className={generationStep >= 3 ? 'text-amber-300 font-bold' : 'text-slate-600'}>
                [3/3] Formulating STAR case studies into {selectedTemplate} layout...
              </p>
            </div>
          )}

        </div>

        {/* Right Column: AI Copilot & Live Output Preview */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Copilot Chat Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[520px] overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold leading-tight">Genie AI Copilot</h3>
                  <p className="text-[10px] text-slate-400">Technical career advisor</p>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-mono">
                Ready
              </span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-xs'
                      : 'bg-slate-100 text-slate-800 rounded-tl-xs border border-slate-200/60'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="text-slate-400 italic text-[11px] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-500" />
                  <span>Genie is writing optimizations...</span>
                </div>
              )}
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setChatInput('Polish my developer bio to emphasize problem-solving.')}
                className="text-[10px] font-medium bg-white hover:bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 transition"
              >
                ⚡ Polish Bio
              </button>
              <button
                type="button"
                onClick={() => setChatInput('Refocus target role on senior distributed systems.')}
                className="text-[10px] font-medium bg-white hover:bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 transition"
              >
                ⚡ Refocus Role
              </button>
            </div>

            {/* Chat Input Bar */}
            <form onSubmit={handleSendCopilot} className="p-3 border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask Genie to tweak bio, case studies, or tone..."
                className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
              />
              <button
                type="submit"
                disabled={chatLoading || !chatInput.trim()}
                className="p-2 rounded-xl bg-[#0f172a] text-white hover:bg-slate-800 transition disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Generated Result Quick Summary Box */}
          {generatedPortfolio && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Portfolio Ready
                </span>
                <span className="text-[11px] font-mono text-emerald-800 font-semibold">
                  @{generatedPortfolio.developer.username}
                </span>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Synthesized <b>{generatedPortfolio.projects.length} showcase projects</b> into the <b>{generatedPortfolio.template}</b> template.
              </p>
              <Link
                to={`/portfolio/${generatedPortfolio.developer.username}`}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition"
              >
                <span>Open Live Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
