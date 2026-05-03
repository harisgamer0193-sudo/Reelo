import { motion } from 'motion/react';
import { Download, CheckCircle2, Copy, Share2, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';

interface ResultData {
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  quality: string;
}

export const ResultCard = ({ data }: { data: ResultData; key?: string }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FFFFFF']
    });
    
    setTimeout(() => {
      // Using window.open is more robust for external CDN links than the 'download' attribute 
      // which can trigger CORS/Private-Network blocks in some browsers.
      window.open(data.videoUrl, '_blank');
      setIsDownloading(false);
    }, 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(data.videoUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-xl mx-auto mt-12 bg-zinc-900/40 border border-white/5 rounded-3xl p-6 sm:p-10 shadow-2xl"
    >
      <div className="glass-obsidian rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden p-6 sm:p-12 relative z-10 border border-white/5">
        <div className="relative mb-8 rounded-[1.8rem] overflow-hidden aspect-video group bg-black/40 shadow-2xl">
          <img
            src={data.thumbnail}
            alt="Preview"
            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
          <div className="absolute top-6 right-6 px-4 py-1.5 bg-black/80 backdrop-blur-xl rounded-full text-[9px] font-black text-white tracking-[0.2em] uppercase">
            {data.duration}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        </div>

        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-white/5 pb-8">
            <div className="space-y-2">
              <span className="text-luxury-mono">OBJECT IDENTIFIED</span>
              <h3 className="text-2xl font-display font-medium text-white tracking-tight leading-tight">{data.title}</h3>
            </div>
            <div className="px-5 py-2 bg-white/5 rounded-full text-[9px] font-black text-white/40 tracking-[0.3em] uppercase border border-white/10">
              {data.quality}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full py-7 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-4 transition-all hover:bg-neutral-100 active:scale-[0.98] disabled:opacity-50 shadow-2xl"
            >
              {isDownloading ? (
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] animate-pulse">Syncing...</span>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.3em]">Extract Media</span>
                </>
              )}
            </button>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={handleCopy}
                className="py-5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl flex items-center justify-center gap-3 transition-all"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white/30" />}
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                  {copied ? 'Captured' : 'Interface'}
                </span>
              </button>
              <button className="py-5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl flex items-center justify-center gap-3 transition-all">
                <Share2 className="w-4 h-4 text-white/30" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Relay</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
