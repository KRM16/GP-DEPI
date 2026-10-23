import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSteps from "./components/WorkflowSteps";
import Features from "./components/Features";
import BottomSections from "./components/BottomSections";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <WorkflowSteps />
        <BottomSections />
      </main>
    </div>
  );
}

export default App;