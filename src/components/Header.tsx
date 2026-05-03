import { motion } from 'motion/react';

export const Header = () => {
  return (
    <header className="relative z-20 w-full px-8 sm:px-12 py-12 flex justify-between items-center mix-blend-difference">
      <div className="flex items-center gap-6">
        <div className="h-[1px] w-12 bg-white/20" />
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black tracking-[0.4em] text-white">REELO</span>
          <span className="text-[9px] font-medium tracking-[0.5em] text-white/30 uppercase">Professional</span>
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="hidden sm:flex items-center gap-6">
          <span className="text-[9px] font-bold tracking-[0.3em] text-white/20 uppercase">V.3.5.0-PRO</span>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center bg-white/5">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
        </div>
      </div>
    </header>
  );
};
