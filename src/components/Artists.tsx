import { motion } from 'motion/react';
import { ExternalLink, MessageCircle } from 'lucide-react';

const artists = [
  {
    name: 'Hannah König',
    role: 'Bühnen- und Kostümbildnerin & Ledergalanteristin',
    phone: '4917612345678', // Example number
    description: 'Spezialisiert auf Leder, Stoff und Stick. Hannah verbindet traditionelles Handwerk mit moderner Ästhetik im Bereich Bühne und Kostüm.',
    link: 'https://www.hannahkoenig.at/',
    works: [
      'https://images.unsplash.com/photo-1544411047-c491e34a2450?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1551733005-731362947113?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    name: 'Florian Tanzer',
    role: 'Keramik & Video-Design',
    phone: '4917687654321', // Example number
    description: 'Launische Keramik trifft auf dynamisches Video-Design. Florian erforscht die Schnittstelle zwischen physischer Form und digitalem Ausdruck.',
    link: 'https://www.cumberland54.com/?page_id=48',
    works: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1565191999001-551c187427bb?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600',
    ]
  }
];

export default function Artists() {
  const getWhatsAppLink = (name: string, phone: string) => {
    const message = encodeURIComponent(`Hallo ${name.split(' ')[0]}, ich habe deine Arbeiten im Cumberland54 gesehen und würde gerne über ein Projekt sprechen!`);
    return `https://wa.me/${phone}?text=${message}`;
  };

  return (
    <section id="kuenstler" className="py-24 px-6 md:px-10 border-b border-brand-border bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-20">
          <span className="text-xl font-display font-black bg-brand-text text-white px-3 py-1">04</span>
          <h2 className="text-sm uppercase tracking-[0.4em] font-black text-brand-text">Künstler • Residenz</h2>
        </div>

        <div className="space-y-48">
          {artists.map((artist, index) => (
            <motion.div
              key={artist.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="grid lg:grid-cols-12 gap-16 relative"
            >
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-brand-accent font-black text-xs uppercase tracking-[0.3em] mb-4">
                  {artist.role}
                </p>
                <h3 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.85] uppercase">
                  {artist.name}
                </h3>
                <p className="text-brand-para leading-relaxed mb-10 text-xl font-medium max-w-md">
                  {artist.description}
                </p>
                
                <div className="flex flex-wrap gap-6">
                  <a
                    href={artist.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 group"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest border-b-2 border-brand-text pb-1 group-hover:border-brand-neon transition-all">
                      Portfolio besuchen
                    </span>
                    <ExternalLink className="w-4 h-4 group-hover:text-brand-neon" />
                  </a>
                  
                  <a
                    href={getWhatsAppLink(artist.name, artist.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn flex items-center justify-center gap-2 !py-2 !px-4 !text-[9px]"
                  >
                    <MessageCircle className="w-3 h-3" />
                    Kontakt via WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative group">
                <div className="absolute -inset-4 border-2 border-brand-text opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
                <div className="flex gap-6 overflow-x-auto pb-12 scrollbar-hide snap-x perspective-1000">
                  {artist.works.map((img, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.05, rotateZ: i % 2 === 0 ? 2 : -2 }}
                      className="min-w-[320px] md:min-w-[450px] aspect-[4/3] bg-brand-secondary border-2 border-brand-text shrink-0 snap-center overflow-hidden shadow-[8px_8px_0px_#00000010] hover:shadow-[12px_12px_0px_var(--color-brand-neon)] transition-all duration-500"
                    >
                      <img
                        src={img}
                        alt={`${artist.name} work ${i + 1}`}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                  ))}
                </div>
                
                {/* Progress bar */}
                <div className="absolute bottom-4 left-0 w-full h-[2px] bg-brand-text/10 overflow-hidden">
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    style={{ transformOrigin: '0%' }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="h-full bg-brand-neon"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
