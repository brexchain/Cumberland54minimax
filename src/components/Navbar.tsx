import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Manifest', href: '#ueber-uns' },
  { name: 'Sektoren', href: '#raeume' },
  { name: 'Inventar', href: '#equipment' },
  { name: 'Residenz', href: '#kuenstler' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b-2 ${
        isScrolled ? 'bg-brand-bg py-2 shadow-[0_4px_0_#000]' : 'bg-transparent py-6'
      } border-brand-text`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex justify-between items-center">
          <a href="/" className="group flex items-center gap-3">
            <span className="text-3xl font-display font-black tracking-tighter uppercase whitespace-nowrap bg-brand-text text-brand-bg px-2 group-hover:bg-brand-accent transition-colors">
              C54
            </span>
            <div className="hidden lg:flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.3em] font-black leading-none">Cumberland</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-accent leading-none">Space Hannover</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] uppercase tracking-[0.4em] font-black hover:text-brand-accent transition-all hover:translate-y-[-2px] inline-block"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#kontakt"
              className="brutal-btn !py-2 !px-6 !text-[10px]"
            >
              Anfragen
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 border-2 border-brand-text bg-brand-neon hover:bg-brand-text hover:text-white transition-all cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden bg-brand-neon flex flex-col justify-center p-12"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 p-4 border-2 border-brand-text"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-6xl font-display font-black uppercase tracking-tighter hover:italic transition-all"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-12"
              >
                <a
                  href="#kontakt"
                  onClick={() => setIsOpen(false)}
                  className="brutal-btn text-2xl block text-center"
                >
                  Platz anfragen
                </a>
              </motion.div>
            </div>
            
            <div className="absolute bottom-12 left-12">
              <p className="text-xs font-black uppercase tracking-widest text-brand-text/40">Cumberland54 • Space</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
