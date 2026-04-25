import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-end px-6 md:px-10 pb-12 overflow-hidden border-b border-brand-border">
      {/* Background massive title */}
      <div className="absolute top-24 left-0 w-full marquee-text -rotate-3 overflow-visible">
        CUMBERLAND54 • CUMBERLAND54 • CUMBERLAND54 • CUMBERLAND54 •
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-9">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-1 bg-brand-text"></span>
              <span className="text-xs font-black uppercase tracking-[0.4em]">Hannover • Werkstatt • Space</span>
            </div>
            <h1 className="text-[14vw] lg:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase mb-6 flex flex-col">
              <span>Raum für</span>
              <span className="text-brand-accent transform -skew-x-12 translate-x-4 md:translate-x-12 inline-block">
                RADIKALE
              </span>
              <span className="flex items-center gap-4">
                KUNST <ArrowDownRight className="w-12 h-12 md:w-24 md:h-24 text-brand-neon" />
              </span>
            </h1>
          </motion.div>
        </div>

        <div className="lg:col-span-3 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <p className="text-lg md:text-xl font-medium leading-tight text-brand-para border-l-2 border-brand-accent pl-6">
              Professionelle Werkstätten für Leder, Holz, Metall und Textil. Ein Biotop für kooperatives Schaffen in Hannover.
            </p>
            <div className="flex flex-col gap-4">
              <a href="#kontakt" className="brutal-btn text-center">
                Platz anfragen
              </a>
              <a href="#mitgliedschaft" className="brutal-btn-secondary text-center">
                Informationen
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 border border-brand-border border-dashed rounded-full flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-center"
        >
          Scroll to <br/> Discover
        </motion.div>
      </div>
    </section>
  );
}
