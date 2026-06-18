import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* Glow effects */}
      <div className="absolute top-[-10%] left-[10%] w-[400px] h-[400px] rounded-full bg-indigo-600/20 blur-[100px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute top-[30%] right-[-5%] w-[450px] h-[450px] rounded-full bg-purple-600/15 blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Header / Nav */}
      <header className="border-b border-white/5 backdrop-blur-md sticky top-0 z-50 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              StudyBuddy
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
              TN Peer Hub
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-indigo-400 transition-colors">Features</a>
            <a href="#rooms" className="hover:text-indigo-400 transition-colors">Study Rooms</a>
            <a href="#quizzes" className="hover:text-indigo-400 transition-colors">Quizzes</a>
            <a href="#forums" className="hover:text-indigo-400 transition-colors">Forums</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-lg shadow-indigo-600/25 transition-all active:scale-95">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight md:leading-none bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Learn Together.<br className="hidden md:inline" />
            Achieve Together.
          </h1>
          <p className="mt-6 text-lg text-slate-400 leading-relaxed">
            The premier peer learning platform designed for high school and college students in Tamil Nadu. 
            Join live WebRTC study rooms, share interactive quizzes, participate in forums, and level up your skills.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto font-bold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-3.5 rounded-xl shadow-xl shadow-indigo-500/20 transition-all hover:-translate-y-0.5 active:scale-95">
              Create a Study Room
            </button>
            <button className="w-full sm:w-auto font-bold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-white/10 px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 active:scale-95">
              Explore Quizzes
            </button>
          </div>
        </div>

        {/* Features Preview Cards */}
        <section id="features" className="mt-28 grid md:grid-template-cols-3 gap-8 text-left">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-indigo-500/35 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-xl font-bold group-hover:scale-110 transition-transform">
              ⚡
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-100">WebRTC Study Rooms</h3>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Video, audio, and text chat rooms powered by WebRTC. Share screens, brainstorm together, and study live with peer mates.
            </p>
          </div>
          
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-purple-500/35 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-xl font-bold group-hover:scale-110 transition-transform">
              📝
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-100">Interactive Quizzes</h3>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Create, take, and share quizzes on various subjects. Challenge your peers and track progress points in real-time.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-pink-500/35 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 text-xl font-bold group-hover:scale-110 transition-transform">
              💬
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-100">Discussion Forums</h3>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Post questions, discuss curriculum subjects, and collaborate on assignments in dedicated peer learning categories.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950 py-12 text-slate-500 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} StudyBuddy Platform. Built for Tamil Nadu Students.</p>
      </footer>
    </div>
  );
}

export default App;
