import { motion } from 'motion/react';
import { LayoutGrid, Info } from 'lucide-react';

const rooms = [
  { id: '02.1', title: 'Ladenlokal', desc: '200 m², große Fensterfront', type: 'Repräsentation' },
  { id: '02.2', title: 'Co-creative-Working', desc: 'Austausch, Planung, Vernetzung', type: 'Büro' },
  { id: '02.3', title: 'Nähzimmer', desc: 'Textilverarbeitung & Leder', type: 'Werkstatt' },
  { id: '02.4', title: 'Holzwerkstatt', desc: 'Maschinenraum & Zuschnitt', type: 'Werkstatt' },
  { id: '02.5', title: 'Metallwerkstatt', desc: 'Schweißen, Schleifen, Formung', type: 'Werkstatt' },
  { id: '02.6', title: 'Kellerbereich', desc: 'Spezialwerkstätten & Lager', type: 'Spezialraum' },
  { id: '02.7', title: 'Infrastruktur', desc: 'Küche, Bad & Gemeinschaft', type: 'Allgemein' },
];

export default function Rooms() {
  return (
    <section id="raeume" className="py-24 px-6 md:px-10 border-b border-brand-border bg-[#F0F0EA]">
      <div className="max-width-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-display font-black border-2 border-brand-text p-2">02</span>
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] font-black text-brand-text">Infrastruktur</h2>
              <p className="text-brand-accent font-black text-[10px] uppercase tracking-widest mt-1 italic">Facility Management System v1.0</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-muted bg-white px-4 py-2 border border-brand-border">
            <LayoutGrid className="w-3 h-3" />
            7 Aktive Sektoren
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-l border-t border-brand-border">
          {rooms.map((room, index) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-8 border-r border-b border-brand-border flex flex-col justify-between h-64 hover:bg-brand-neon group transition-all cursor-crosshair relative overflow-hidden"
            >
              <div className="flex justify-between items-start relative z-10">
                <span className="text-[12px] font-mono tracking-tighter text-brand-text font-bold">SEC_{room.id}</span>
                <Info className="w-4 h-4 opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="relative z-10">
                <p className="text-[10px] font-black text-brand-accent mb-2 uppercase tracking-[0.2em]">{room.type}</p>
                <h4 className="text-2xl font-black uppercase leading-none mb-3 group-hover:italic">{room.title}</h4>
                <p className="text-[11px] font-medium text-brand-para uppercase tracking-wider leading-relaxed">
                  {room.desc}
                </p>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 text-[6rem] font-display font-black text-brand-text opacity-0 group-hover:opacity-5 transform translate-y-10 group-hover:translate-y-0 transition-all">
                {room.id.split('.')[1]}
              </div>
            </motion.div>
          ))}
          
          <motion.a 
            href="#kontakt"
            className="p-8 border-r border-b border-brand-border flex items-center justify-center h-64 bg-brand-text text-brand-bg hover:bg-brand-accent transition-colors group cursor-pointer"
          >
            <div className="text-center group-hover:scale-110 transition-transform">
              <p className="text-[10px] uppercase font-black tracking-[0.3em] mb-4">Werde Teil des Space</p>
              <p className="text-4xl font-display font-black uppercase">Tour <br/> Buchen</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
