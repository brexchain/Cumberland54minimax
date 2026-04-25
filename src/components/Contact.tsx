import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 px-6 md:px-10 border-b border-brand-border bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
        <div>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xl font-display font-black bg-brand-text text-white px-3 py-1">06</span>
            <h2 className="text-sm uppercase tracking-[0.4em] font-black text-brand-text">Verbindung • Anfrage</h2>
          </div>
          <p className="text-6xl md:text-7xl font-black leading-[0.85] tracking-tighter uppercase text-brand-text mb-12">
            Werde Teil <br/> <span className="text-brand-accent">des Gefüges.</span>
          </p>
          <p className="text-xl text-brand-para leading-relaxed mb-12 font-medium max-w-md">
            Wir sichten alle Anfragen persönlich. Qualität und Kompatibilität stehen bei uns vor Wachstum.
          </p>
          <div className="space-y-10 pt-12 border-t-2 border-brand-text">
            <div>
              <p className="text-[10px] uppercase font-black text-brand-muted mb-2 tracking-widest">Digital Dispatch</p>
              <a href="mailto:info@cumberland54.com" className="text-2xl font-black hover:text-brand-accent transition-colors underline decoration-brand-neon decoration-4 underline-offset-8">INFO@CUMBERLAND54.COM</a>
            </div>
            <div>
              <p className="text-[10px] uppercase font-black text-brand-muted mb-2 tracking-widest">Physical Hub</p>
              <p className="text-2xl font-black uppercase tracking-tight">Cumberlandstraße 54, <br/> 30161 Hannover</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 border-2 border-brand-text pointer-events-none translate-x-2 translate-y-2"></div>
          <div className="bg-brand-secondary p-12 border-2 border-brand-text relative z-10 shadow-[20px_20px_0px_var(--color-brand-neon)]">
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-[0.3em] text-brand-text">Name / Identität</label>
                <input type="text" className="w-full bg-transparent border-b-2 border-brand-text py-4 font-display font-black uppercase text-xl focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-text/20" placeholder="DEIN NAME" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-[0.3em] text-brand-text">E-Mail Adresse</label>
                <input type="email" className="w-full bg-transparent border-b-2 border-brand-text py-4 font-display font-black uppercase text-xl focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-text/20" placeholder="EMAIL@ADRESSE.DE" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase font-black tracking-[0.3em] text-brand-text">Anliegen</label>
                <div className="flex flex-wrap gap-3">
                  {['Warteliste', 'Projekt', 'Besuch', 'Kooperation'].map((tag) => (
                    <button 
                      key={tag}
                      type="button"
                      className="px-4 py-2 border-2 border-brand-text text-[10px] uppercase font-black hover:bg-brand-text hover:text-white transition-all focus:bg-brand-text focus:text-white"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <button className="brutal-btn w-full mt-8 flex items-center justify-center gap-3 py-6">
                <Send className="w-5 h-5" />
                Nachricht abfeuern
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
