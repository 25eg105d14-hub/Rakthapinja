import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      
      {/* Intro Overlay */}
      {!started && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
           <div className="max-w-md p-8 border border-cyan-900/50 bg-slate-950/80 shadow-[0_0_50px_rgba(34,211,238,0.15)] rounded-2xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-cyan-950/50 rounded-full flex items-center justify-center border border-cyan-500 shadow-[0_0_20px_#22d3ee] mb-6 animate-pulse">
                 <Terminal size={32} className="text-cyan-400" />
              </div>
              <h1 className="text-4xl font-display font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">NEON <span className="text-cyan-400">NAJA</span></h1>
              <p className="text-slate-400 mb-8 font-serif italic text-sm">Experience the cyber-grid with AI-generated synthwave frequencies.</p>
              
              <button 
                 onClick={() => setStarted(true)}
                 className="group relative px-8 py-4 bg-transparent font-display font-bold tracking-widest uppercase overflow-hidden rounded outline-none w-full"
              >
                 <div className="absolute inset-0 bg-cyan-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                 <div className="absolute inset-0 border-2 border-cyan-400 group-hover:border-white transition-colors duration-300 z-0"></div>
                 <span className="relative z-10 text-cyan-400 group-hover:text-white transition-colors duration-300 drop-shadow-[0_0_5px_#22d3ee]">
                    Initialize Sequence
                 </span>
              </button>
           </div>
        </div>
      )}

      {/* Main App Layout */}
      <div className={`flex-1 flex flex-col transition-opacity duration-1000 ${started ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Header */}
        <header className="w-full flex items-center justify-center p-6 border-b border-white/5 bg-black/20 backdrop-blur-sm z-10">
           <h1 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 filter drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
             NEON NAJA
           </h1>
        </header>

        {/* Game Area */}
        <main className="flex-1 flex items-center justify-center p-4 pb-32 overflow-hidden relative">
           {/* Background Grid Accent */}
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] pointer-events-none" />
           
           <div className="z-10 w-full flex justify-center mt-[-40px] md:mt-0">
             <SnakeGame isActive={started} />
           </div>
        </main>

        <MusicPlayer autoPlay={started} />
      </div>
    </div>
  );
}
