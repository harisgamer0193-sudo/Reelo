export const Footer = () => {
  return (
    <footer className="w-full mt-auto">
      <div className="max-w-7xl mx-auto px-10 py-16 flex flex-col md:flex-row justify-between items-center gap-10 opacity-30">
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="text-[10px] font-display font-bold tracking-[0.4em] uppercase">Reelo Studio</div>
          <p className="text-[9px] font-mono tracking-widest leading-none">Extraction Protocol Alpha.26</p>
        </div>

        <div className="flex gap-10 text-[9px] font-bold tracking-[0.2em] uppercase">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Infrastructure</a>
        </div>

        <div className="text-[9px] font-mono tracking-[0.3em] font-medium opacity-50 uppercase">
          [ 2026 // ESTABLISHED ]
        </div>
      </div>
    </footer>
  );
};
