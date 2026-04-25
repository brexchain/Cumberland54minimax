import { motion } from 'motion/react';
import { Hammer, Scissors, Layers, Cpu } from 'lucide-react';

const equipmentGroups = [
  {
    title: 'Holz & Glas',
    icon: <Layers className="w-5 h-5" />,
    desc: 'Bandsägen, Kappsägen, Zylinderschleifmaschinen, Glasschmelzofen.',
  },
  {
    title: 'Metall & Keramik',
    icon: <Hammer className="w-5 h-5" />,
    desc: 'MIG/MAG Schweißgerät, WIG-Anlage, Brennöfen für Keramik.',
  },
  {
    title: 'Stoff & Leder',
    icon: <Scissors className="w-5 h-5" />,
    desc: 'Dürkopp Adler Industrie-Nähmaschinen, Lederspaltmaschinen.',
  },
  {
    title: 'Präzision & Sand',
    icon: <Cpu className="w-5 h-5" />,
    desc: 'Sandstrahlkabine, Feinmechanik-Tools, Plotter.',
  }
];

export default function Equipment() {
  return (
    <section id="equipment" className="py-24 px-6 md:px-10 border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-20">
          <span className="text-xl font-display font-black bg-brand-text text-white px-3 py-1">03</span>
          <h2 className="text-sm uppercase tracking-[0.4em] font-black text-brand-text">Ausrüstung • Inventar</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            {equipmentGroups.map((group, index) => (
              <motion.div 
                key={group.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="flex items-center gap-6 mb-4">
                  <div className="p-3 bg-brand-text text-white group-hover:bg-brand-neon group-hover:text-brand-text transition-colors duration-300">
                    {group.icon}
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter">{group.title}</h3>
                </div>
                <p className="text-brand-para font-medium ml-16 border-l border-brand-border pl-6 leading-relaxed max-w-sm">
                  {group.desc}
                </p>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-brand-text p-12 text-brand-bg relative overflow-hidden flex flex-col justify-between profile-card">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-neon/10 -mr-16 -mt-16 rounded-full blur-3xl opacity-50"></div>
            
            <div className="relative z-10">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 border-b-2 border-brand-neon/50 pb-2 inline-block">Nutzungsbedingungen</h3>
              <p className="text-2xl md:text-3xl font-display font-bold leading-tight mb-12">
                „Wir teilen nicht nur Werkzeug, sondern Wissen.“
              </p>
              <ul className="space-y-4 text-sm font-medium opacity-80">
                <li className="flex gap-3">
                  <span className="text-brand-neon">/</span> 
                  Inklusive für alle Mitglieder
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-neon">/</span> 
                  Professionelle Einweisung obligatorisch
                </li>
                <li className="flex gap-3">
                  <span className="text-brand-neon">/</span> 
                  24/7 Zugang nach Absprache
                </li>
              </ul>
            </div>

            <div className="mt-12 pt-8 border-t border-brand-bg/20">
              <p className="text-[9px] uppercase font-black tracking-widest text-brand-neon leading-tight max-w-xs">
                Materialkosten werden monatlich nach Verbrauch transparent abgerechnet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
