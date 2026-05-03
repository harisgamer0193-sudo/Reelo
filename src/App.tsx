import { useState, useEffect, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, AlertCircle, ArrowRight, Shield } from 'lucide-react';
import { Background } from './components/Background';
import { Header } from './components/Header';
import { ResultCard } from './components/ResultCard';
import { Footer } from './components/Footer';

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleDownload = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const apiBaseUrl = import.meta.env.VITE_API_URL || window.location.origin;
    const apiUrl = `${apiBaseUrl}/api/download?url=${encodeURIComponent(url.trim())}`;

    console.log("User Input:", url);
    console.log("Initiating Request to:", apiUrl);

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      console.log("API Response:", data);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch video. Please try a valid public link.');
      }

      if (!data.videoUrl) {
        throw new Error('No video found at this location.');
      }

      setResult(data);
      
      // Auto-scroll to result on mobile
      if (window.innerWidth < 640) {
        setTimeout(() => {
          window.scrollTo({ top: 400, behavior: 'smooth' });
        }, 100);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-white selection:text-black flex flex-col">
      <Background />
      <Header />

      <main className="relative z-10 flex-1 flex flex-col items-center">
        <div className="w-full max-w-6xl mx-auto px-6 pt-32 sm:pt-48 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-3 mb-10 overflow-hidden">
              <motion.span 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-luxury-mono"
              >
                PROXIMA SIGNAL INTERFACE
              </motion.span>
            </div>
            <h1 className="text-7xl sm:text-[11rem] md:text-[14rem] font-display font-medium text-white text-luxury-heading mb-12 select-none">
              REELO
            </h1>
            <p className="text-white/20 text-[10px] sm:text-xs uppercase tracking-[0.6em] font-bold mb-24 max-w-xs mx-auto leading-loose mix-blend-overlay">
              HIGH-FIDELITY MEDIA <br/>EXTRACTION PROTOCOL
            </p>
          </motion.div>

          {/* Precision Input Field */}
          <motion.form 
            onSubmit={handleDownload}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-3xl mx-auto relative px-4 sm:px-0"
          >
            <div className="relative input-luxury-container rounded-2xl flex flex-col sm:flex-row gap-3 p-3 shadow-[0_100px_150px_-50px_rgba(0,0,0,1)]">
              <div className="flex-1 flex items-center px-6 gap-5">
                <div className="relative">
                  <Search className="w-4 h-4 text-white/20" />
                  {loading && <div className="absolute inset-0 bg-white/40 blur-md animate-pulse" />}
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Insert Media Protocol Link"
                  className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-white placeholder:text-white/10 font-medium py-5 sm:py-6 text-base sm:text-xl tracking-tight"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !url}
                className="bg-white text-black px-12 py-5 sm:py-0 h-full rounded-xl font-bold flex items-center justify-center gap-4 hover:bg-neutral-100 disabled:opacity-0 disabled:pointer-events-none transition-all active:scale-[0.94] text-[11px] uppercase tracking-[0.3em] overflow-hidden"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Initialize <ArrowRight className="w-5 h-5 opacity-40" />
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Feedback Layer */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-12 flex items-center gap-3 text-white/40 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl mx-auto w-fit shadow-2xl backdrop-blur-xl"
              >
                <AlertCircle className="w-4 h-4 text-white/60" />
                <span className="text-[10px] font-bold tracking-widest uppercase">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Primary Viewport for Results */}
          <div className="flex justify-center w-full min-h-[500px]">
             {loading && !result && (
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-xl mt-20 p-8 sm:p-12 bg-zinc-900/40 rounded-[2.5rem] flex flex-col gap-10 animate-pulse border border-white/5"
                >
                  <div className="w-full aspect-video bg-white/5 rounded-[1.5rem]" />
                  <div className="space-y-6">
                    <div className="h-2 w-32 bg-white/5 rounded-full" />
                    <div className="h-8 w-2/3 bg-white/5 rounded-2xl" />
                    <div className="h-20 w-full bg-white/5 rounded-2xl mt-10" />
                  </div>
                </motion.div>
              )}
              
              <AnimatePresence mode="wait">
                {result && <ResultCard key="result" data={result} />}
              </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
