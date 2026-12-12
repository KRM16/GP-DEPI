import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  getAdditionalUserInfo,
} from 'firebase/auth';
import { auth, githubProvider } from './firebase';
import { getDisplayName, getGithubUsername, saveGithubUsername } from './utils/githubUsername';

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // GitHub username captured right after a GitHub sign-in (before storage is re-read)
  const [freshGithubUsername, setFreshGithubUsername] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = useMemo(() => {
    async function signup(email, password, displayName) {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) await updateProfile(credential.user, { displayName });
      return credential;
    }

    async function login(email, password, remember = true) {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      return signInWithEmailAndPassword(auth, email, password);
    }

    async function loginWithGithub() {
      const result = await signInWithPopup(auth, githubProvider);
      const username = getAdditionalUserInfo(result)?.username;
      if (username) {
        saveGithubUsername(result.user.uid, username);
        setFreshGithubUsername(username);
      }
      return result;
    }

    function resetPassword(email) {
      return sendPasswordResetEmail(auth, email);
    }

    async function logout() {
      setFreshGithubUsername('');
      return signOut(auth);
    }

    const githubUsername = freshGithubUsername || getGithubUsername(currentUser);

    return {
      currentUser,
      githubUsername,
      displayName: githubUsername || getDisplayName(currentUser),
      signup,
      login,
      loginWithGithub,
      resetPassword,
      logout,
    };
  }, [currentUser, freshGithubUsername]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50" role="status" aria-live="polite">
        <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-amber-400 animate-spin" />
        <span className="sr-only">Loading…</span>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
