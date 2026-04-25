import { motion } from 'motion/react';

export default function Membership() {
  return (
    <section id="mitgliedschaft" className="py-24 px-6 md:px-10 border-b border-brand-border bg-[#EBEBE6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-20">
          <span className="text-xl font-display font-black bg-brand-text text-white px-3 py-1">05</span>
          <h2 className="text-sm uppercase tracking-[0.4em] font-black text-brand-text">Konditionen • Invest</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Full Membership */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-brand-text text-brand-bg p-12 flex flex-col justify-between shadow-[16px_16px_0px_var(--color-brand-accent)]"
          >
            <div>
              <div className="flex justify-between items-start mb-12">
                <h3 className="text-6xl font-black italic tracking-tighter leading-none">ab 200€</h3>
                <span className="text-[10px] uppercase font-black tracking-widest bg-brand-neon text-brand-text px-2 py-1">Best Value</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.4em] font-black opacity-70 mb-10 text-brand-neon">Status: Full Membership</p>
              <ul className="space-y-6 mb-12 text-lg font-medium opacity-90 border-t border-brand-bg/10 pt-10">
                <li className="flex gap-4 items-center"><span className="w-2 h-2 bg-brand-neon"></span> Fester Arbeitsbereich (24/7)</li>
                <li className="flex gap-4 items-center"><span className="w-2 h-2 bg-brand-neon"></span> Alle Werkstätten & Maschinen</li>
                <li className="flex gap-4 items-center"><span className="w-2 h-2 bg-brand-neon"></span> Kunst- & Handwerksnetzwerk</li>
                <li className="flex gap-4 items-center"><span className="w-2 h-2 bg-brand-neon"></span> Volle Infrastruktur & Lager</li>
              </ul>
            </div>
            <a href="#kontakt" className="brutal-btn !bg-brand-bg !text-brand-text hover:!bg-brand-neon w-full text-center">
              Warteliste betreten
            </a>
          </motion.div>

          {/* Temporary Usage */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="border-4 border-brand-text bg-white p-12 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-12">
                <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-brand-accent italic leading-none">Spezialprojekte</h3>
                <span className="text-[10px] font-mono opacity-40">#TEMP_RENT_01</span>
              </div>
              <p className="text-brand-para text-2xl font-bold leading-tight mb-12 uppercase">
                Kurzfristige Miete für <span className="text-brand-accent italic">Bühnenbild, Video & Malerei.</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-black uppercase tracking-widest mb-12">
                <p className="p-3 bg-brand-secondary">/ Projekt-Support</p>
                <p className="p-3 bg-brand-secondary">/ Werkzeug-Pool</p>
                <p className="p-3 bg-brand-secondary">/ Material-Service</p>
                <p className="p-3 bg-brand-secondary">/ Ausstellungs-Coop</p>
              </div>
            </div>
            <a href="#kontakt" className="brutal-btn-secondary w-full text-center">
              Projekt anfragen
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
