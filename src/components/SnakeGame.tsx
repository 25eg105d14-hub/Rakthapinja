import React, { useState, useEffect, useRef } from 'react';
import { Trophy, RefreshCw, PlaySquare } from 'lucide-react';

const GRID_SIZE = 20;

export function SnakeGame({ isActive }: { isActive: boolean }) {
  const [snake, setSnake] = useState([{x: Math.floor(GRID_SIZE/2), y: Math.floor(GRID_SIZE/2)}]);
  const [dir, setDir] = useState({x: 0, y: -1});
  const [food, setFood] = useState({x: 5, y: 5});
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentDir = useRef(dir);
  
  useEffect(() => {
    currentDir.current = dir;
  }, [dir]);

  const placeFood = (currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
      const isOnSnake = currentSnake.some(s => s.x === newFood.x && s.y === newFood.y);
      if (!isOnSnake) break;
    }
    setFood(newFood);
  };

  const resetGame = () => {
    setSnake([{x: Math.floor(GRID_SIZE/2), y: Math.floor(GRID_SIZE/2)}]);
    setDir({x: 0, y: -1});
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    placeFood([{x: Math.floor(GRID_SIZE/2), y: Math.floor(GRID_SIZE/2)}]);
  };

  useEffect(() => {
    if (!isActive || gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const nextDir = currentDir.current;
        const newHead = { x: head.x + nextDir.x, y: head.y + nextDir.y };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }
        
        if (prev.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];
        
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const nextScore = s + 10;
            setHighScore(h => Math.max(h, nextScore));
            return nextScore;
          });
          placeFood(newSnake);
        } else {
          newSnake.pop();
        }
        
        return newSnake;
      });
    };

    // Increase speed slightly as score goes up, base is 150ms
    const currentSpeed = Math.max(50, 150 - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(intervalId);
  }, [isActive, gameOver, isPaused, food, score]);

  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault(); // prevent scrolling
      }
      
      const cd = currentDir.current;

      if (e.key === ' ' || e.key === 'Escape') {
        if (!gameOver) setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (cd.y === 0) setDir({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (cd.y === 0) setDir({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (cd.x === 0) setDir({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (cd.x === 0) setDir({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, isPaused, gameOver]);

  return (
    <div className="flex flex-col items-center max-w-lg w-full">
      {/* Score Header */}
      <div className="flex w-full justify-between items-end mb-4 px-2 font-display">
        <div className="flex flex-col">
           <span className="text-cyan-400 text-xs uppercase tracking-widest opacity-80 shadow-cyan-400/50 drop-shadow-md">Score</span>
           <span className="text-4xl font-bold text-white tracking-widest">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-center text-fuchsia-400 text-xs uppercase tracking-widest opacity-80 gap-1 drop-shadow-md">
             <Trophy size={12} /> High Score
           </div>
           <span className="text-xl font-bold text-slate-300 tracking-widest">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative w-full aspect-square bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(34,211,238,0.15)] ring-1 ring-cyan-900/50">
        
        {/* Retro Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        {/* Snake & Food */}
        <div className="absolute inset-0">
           {snake.map((segment, i) => {
             const isHead = i === 0;
             return (
               <div 
                 key={`${segment.x}-${segment.y}-${i}`}
                 className={`absolute transition-all duration-75 ${isHead ? 'bg-cyan-300 z-10 shadow-[0_0_15px_#67e8f9]' : 'bg-cyan-500/80 shadow-[0_0_8px_#06b6d4]'}`}
                 style={{
                   left: `${(segment.x / GRID_SIZE) * 100}%`,
                   top: `${(segment.y / GRID_SIZE) * 100}%`,
                   width: `${100 / GRID_SIZE}%`,
                   height: `${100 / GRID_SIZE}%`,
                   borderRadius: isHead ? '4px' : '2px',
                   transform: 'scale(0.9)', // tiny gap between segments
                 }}
               />
             );
           })}
           
           <div 
             className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_#d946ef] animate-[pulse_1s_ease-in-out_infinite]"
             style={{
               left: `${(food.x / GRID_SIZE) * 100}%`,
               top: `${(food.y / GRID_SIZE) * 100}%`,
               width: `${100 / GRID_SIZE}%`,
               height: `${100 / GRID_SIZE}%`,
               transform: 'scale(0.8)',
             }}
           />
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            {gameOver ? (
               <>
                 <h2 className="text-4xl font-display font-bold text-fuchsia-500 mb-2 drop-shadow-[0_0_10px_#d946ef]">GAME OVER</h2>
                 <p className="text-cyan-100 mb-6 font-mono text-sm">Final Score: {score}</p>
                 <button 
                   onClick={resetGame}
                   className="flex items-center gap-2 px-6 py-3 bg-cyan-950 border border-cyan-400 text-cyan-400 font-display font-bold uppercase tracking-widest rounded shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:bg-cyan-900 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all active:scale-95"
                 >
                   <RefreshCw size={18} /> Restart System
                 </button>
               </>
            ) : (
               <>
                 <h2 className="text-3xl font-display font-bold text-cyan-400 mb-6 drop-shadow-[0_0_10px_#22d3ee]">PAUSED</h2>
                 <button 
                   onClick={() => setIsPaused(false)}
                   className="flex items-center gap-2 px-6 py-3 bg-slate-800 border border-slate-500 text-slate-200 font-display font-bold uppercase tracking-widest rounded hover:bg-slate-700 transition-all active:scale-95"
                 >
                   <PlaySquare size={18} /> Resume
                 </button>
               </>
            )}
          </div>
        )}
      </div>
      
      {/* Controls Hint */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-500">
         <span className="flex items-center gap-1"><kbd className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-slate-400">WASD</kbd> or <kbd className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-slate-400">Arrows</kbd> to Move</span>
         <span className="flex items-center gap-1"><kbd className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-slate-400">Space</kbd> to Pause</span>
      </div>
    </div>
  );
}
