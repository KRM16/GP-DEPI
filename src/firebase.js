import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyACLUSmNnjPDVpfEHDF5Av2UZAIwG5JKFA",
  authDomain: "portfoliogenie-e2f19.firebaseapp.com",
  projectId: "portfoliogenie-e2f19",
  storageBucket: "portfoliogenie-e2f19.firebasestorage.app",
  messagingSenderId: "845248827597",
  appId: "1:845248827597:web:ec286e0e8ce83a0faf5984"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();