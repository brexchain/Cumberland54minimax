import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="ueber-uns" className="py-32 px-6 md:px-10 border-b border-brand-border bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-xl font-display font-black bg-brand-text text-white px-3 py-1">01</span>
            <h2 className="text-sm uppercase tracking-[0.4em] font-black text-brand-text">Das Manifest</h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-black leading-none tracking-tighter uppercase text-brand-text mb-12"
          >
            Kollaboratives <br/> Schaffen <br/> <span className="text-brand-accent">In Hannover.</span>
          </motion.p>
          <div className="w-24 h-24 border-2 border-brand-text flex items-center justify-center rounded-full rotate-12 hover:rotate-0 transition-transform">
            <span className="text-[10px] font-black uppercase text-center leading-none">Est. <br/> 2024</span>
          </div>
        </div>
        
        <div className="lg:col-span-8 space-y-12">
          <p className="text-2xl md:text-3xl font-medium leading-[1.2] text-brand-para border-l-4 border-brand-text pl-8">
            Cumberland54 ist mehr als eine Werkstatt. Es ist ein lebendiges Biotop für alle, die professionell im Bereich Kunst, Design und Handwerk tätig sind. Wir glauben an die Symbiose aus traditionellem Wissen und radikalem Experiment.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 pt-12 border-t-2 border-brand-text">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-secondary p-8 border border-brand-border"
            >
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-brand-accent italic">01.1 Mission</h3>
              <p className="text-sm text-brand-para leading-relaxed font-semibold">
                Wir demokratisieren den Zugang zu industriellen Fertigungsmethoden für die freie Szene.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-brand-text p-8 text-brand-bg shadow-[8px_8px_0px_var(--color-brand-neon)]"
            >
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 text-brand-neon italic">01.2 Synergie</h3>
              <p className="text-sm leading-relaxed font-semibold">
                Schnittstellen zwischen den Gewerken schaffen neue Qualitäten, die im solitären Schaffen verloren gehen.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
