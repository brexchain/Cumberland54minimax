export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t-2 border-brand-text px-6 md:px-10 py-12 bg-white relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="flex flex-col gap-6">
          <div className="text-4xl font-display font-black leading-none">
            CUMBERLAND <br/> <span className="text-brand-accent">54_SPACE</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] font-black max-w-sm leading-relaxed opacity-60">
            Verein zur Förderung und Vernetzung von Kunst, Handwerk & Kultur. Ein kooperativer Raum in Hannover für radikale Ideen und ehrliches Handwerk.
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-brand-neon transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-neon transition-colors">Vimeo</a>
            <a href="#" className="hover:text-brand-neon transition-colors">Email</a>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <div className="text-[10px] font-black uppercase tracking-widest text-brand-text">
              &copy; {currentYear} CUMBERLAND54 VEREIN • ALLES RECHTE VORBEHALTEN
            </div>
            <div className="flex gap-6 text-[9px] font-bold uppercase tracking-widest text-brand-muted">
              <a href="#" className="hover:text-brand-text transition-colors">Impressum</a>
              <a href="#" className="hover:text-brand-text transition-colors">Datenschutz</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative tech line */}
      <div className="mt-12 flex justify-between items-center text-[8px] font-mono opacity-20 uppercase tracking-[0.5em]">
        <span>SYS_STATUS: ACTIVE</span>
        <span className="hidden md:block">LATENCY: 12MS • LOAD: 54% • C54_ENGINE_V3.1</span>
        <span>HANNOVER_DE</span>
      </div>
    </footer>
  );
}
