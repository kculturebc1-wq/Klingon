
import React, { useState, useEffect } from 'react';
import { HUDCard } from './components/HUDCard';
import { MetallicButton } from './components/MetallicButton';
import { generateKlingonExercise, getKlingonFeedback } from './services/gemini';
import { INITIAL_STATS, LESSON_PATH, COLORS } from './constants';
import { Rank } from './types';
import { LineChart, Line, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';

type Screen = 'PATH' | 'TRAINING' | 'RESULT';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('PATH');
  const [stats, setStats] = useState(INITIAL_STATS);
  const [loading, setLoading] = useState(false);
  const [exercise, setExercise] = useState<any>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startTraining = async () => {
    setLoading(true);
    try {
      const data = await generateKlingonExercise("Combat Commands");
      setExercise(data);
      setScreen('TRAINING');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (word: string) => {
    const correct = word === exercise.correctWord;
    setSelectedWord(word);
    setIsCorrect(correct);
    setLoading(true);
    const msg = await getKlingonFeedback(correct, word);
    setFeedback(msg);
    setLoading(false);
    
    if (correct) {
      setStats(prev => ({ ...prev, honor: prev.honor + 50, xp: prev.xp + 100 }));
    }
    
    setTimeout(() => {
      setScreen('RESULT');
    }, 1500);
  };

  const renderPath = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <HUDCard subtitle="IKV ROTARRAN" title="TACTICAL NODE">
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="w-full flex justify-between px-4 text-xs font-bold uppercase tracking-widest text-[#59f20d]/60">
            <span>CLOAK: Active</span>
            <span>SHIELDS: 100%</span>
          </div>
          <div className="relative w-full aspect-video bg-black/40 rounded border border-[#2f4922] flex items-center justify-center">
             <img 
               src="https://picsum.photos/id/1015/600/400" 
               className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale contrast-125"
               alt="Space"
             />
             <div className="z-10 text-center">
               <h4 className="text-[#59f20d] text-2xl font-bold tracking-tighter drop-shadow-lg">B'REL CLASS</h4>
               <p className="text-[#ffbf00] text-[10px] tracking-widest font-bold">WARRIOR'S PATH INITIALIZED</p>
             </div>
          </div>
        </div>
      </HUDCard>

      <HUDCard title="WARRIOR'S PROGRESS">
        <div className="space-y-4">
           {LESSON_PATH.map((lesson) => (
             <div key={lesson.id} className="flex items-center gap-4 group cursor-pointer">
               <div className={`w-12 h-12 flex items-center justify-center blade-clip transition-all ${
                 lesson.status === 'conquered' ? 'bg-[#59f20d] text-black' : 
                 lesson.status === 'active' ? 'bg-[#ffbf00] text-black animate-pulse' : 'bg-white/10 text-white/40'
               }`}>
                 <span className="text-xl">⚔️</span>
               </div>
               <div className="flex-1">
                 <h4 className={`text-sm font-bold tracking-wider ${lesson.status === 'locked' ? 'text-white/30' : 'text-white'}`}>
                   {lesson.title}
                 </h4>
                 <p className="text-[10px] text-white/50 uppercase">{lesson.sector}: {lesson.status}</p>
               </div>
               {lesson.status === 'active' && (
                 <MetallicButton onClick={startTraining} className="py-1 px-4 text-xs">ENGAGE</MetallicButton>
               )}
             </div>
           ))}
        </div>
      </HUDCard>
    </div>
  );

  const renderTraining = () => (
    <div className="space-y-8 animate-in zoom-in duration-300">
      <div className="text-center space-y-2">
        <p className="text-[#ffbf00] text-xs font-bold tracking-[0.3em] uppercase">Tactical Linguistics</p>
        <h2 className="text-white text-3xl font-bold tracking-tight">"{exercise?.prompt}"</h2>
        <p className="text-[#59f20d] text-sm font-medium tracking-wide animate-pulse">AWAITING INPUT...</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {exercise?.options.map((opt: string) => (
          <button 
            key={opt}
            onClick={() => submitAnswer(opt)}
            disabled={loading}
            className="h-16 bg-[#1a2416] border border-[#2f4922] blade-clip text-[#59f20d] font-bold text-lg hover:bg-[#59f20d] hover:text-black transition-all disabled:opacity-50"
          >
            {opt}
          </button>
        ))}
      </div>

      <HUDCard subtitle="Vocal Analysis" title="WAVEFORM FEED">
         <div className="h-24 w-full">
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={Array.from({length: 20}).map((_, i) => ({ val: Math.random() * 10 }))}>
                <Line type="monotone" dataKey="val" stroke={COLORS.PRIMARY} strokeWidth={3} dot={false} />
             </LineChart>
           </ResponsiveContainer>
         </div>
         <p className="text-center text-[10px] text-[#59f20d]/60 mt-2 uppercase tracking-widest">Master Frequency Matched: 94.2%</p>
      </HUDCard>
    </div>
  );

  const renderResult = () => (
    <div className="flex flex-col items-center justify-center space-y-8 animate-in fade-in scale-95 duration-500 py-12">
      <div className="text-center">
        <h1 className={`text-7xl font-bold tracking-tighter drop-shadow-[0_0_15px_rgba(89,242,13,0.8)] ${isCorrect ? 'text-[#59f20d]' : 'text-[#f20d0d]'}`}>
          {isCorrect ? "Qapla'!" : "Heghlu'!"}
        </h1>
        <p className="text-white text-xl font-bold uppercase tracking-widest mt-4">VICTORY REPORT</p>
      </div>

      <HUDCard className="w-full max-w-sm">
        <div className="text-center space-y-4">
          <div className="text-[#cb9090] italic text-lg leading-relaxed">
            "{feedback}"
          </div>
          <div className="flex justify-center gap-8 py-4 border-y border-white/5">
            <div>
              <p className="text-[10px] text-white/50 uppercase">Honor</p>
              <p className="text-[#ffbf00] text-2xl font-bold">+{isCorrect ? 50 : 0}</p>
            </div>
            <div>
              <p className="text-[10px] text-white/50 uppercase">Combat XP</p>
              <p className="text-[#59f20d] text-2xl font-bold">+{isCorrect ? 100 : 10}</p>
            </div>
          </div>
          <MetallicButton onClick={() => setScreen('PATH')} className="w-full mt-4">Continue Path</MetallicButton>
        </div>
      </HUDCard>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0c08] klingon-grid text-slate-100 flex flex-col max-w-md mx-auto relative border-x border-[#2f4922] shadow-2xl">
      <header className="p-4 border-b border-[#2f4922] bg-[#162310]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-[#59f20d] rounded-full flex items-center justify-center text-black font-black">KA</div>
             <div>
               <h1 className="text-sm font-bold tracking-widest uppercase">Qapla' Academy</h1>
               <p className="text-[9px] text-[#ffbf00] tracking-widest font-bold">CMDR. {stats.rank.toUpperCase()} // LVL {stats.level}</p>
             </div>
          </div>
          <div className="text-right">
             <div className="flex items-center gap-1 text-[#59f20d]">
               <span className="text-xs font-bold">{stats.honor} HONOR</span>
             </div>
          </div>
        </div>
        <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-[#59f20d]" style={{ width: `${(stats.xp / stats.nextLevelXp) * 100}%` }} />
        </div>
      </header>

      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        {loading && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-[#59f20d]/20 border-t-[#59f20d] rounded-full animate-spin" />
            <p className="text-[#59f20d] font-bold tracking-[0.2em] animate-pulse">ACCESSING DATABANKS...</p>
          </div>
        )}

        {screen === 'PATH' && renderPath()}
        {screen === 'TRAINING' && renderTraining()}
        {screen === 'RESULT' && renderResult()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto bg-gradient-to-t from-[#0a0c08] via-[#0a0c08] to-transparent z-40 pointer-events-none">
        <div className="flex justify-between gap-2 pointer-events-auto">
          <MetallicButton onClick={() => setScreen('PATH')} variant="ghost" className="flex-1 py-2">
            <span className="text-[10px]">TRAIN</span>
          </MetallicButton>
          <MetallicButton variant="ghost" className="flex-1 py-2 opacity-40 grayscale">
            <span className="text-[10px]">MAP</span>
          </MetallicButton>
          <MetallicButton variant="ghost" className="flex-1 py-2 opacity-40 grayscale">
            <span className="text-[10px]">CLAN</span>
          </MetallicButton>
          <MetallicButton variant="ghost" className="flex-1 py-2 opacity-40 grayscale">
            <span className="text-[10px]">SYS</span>
          </MetallicButton>
        </div>
      </nav>
      
      <div className="scanline fixed inset-0 z-[60] pointer-events-none" />
    </div>
  );
};

export default App;
