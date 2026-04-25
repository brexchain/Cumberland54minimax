import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, RefreshCcw } from 'lucide-react';

export default function ManifestoGenerator() {
  const [manifesto, setManifesto] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');

  const generateManifesto = async () => {
    if (!keyword) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a short, avant-garde, brutalist artistic manifesto (max 50 words) in German based on the keyword: "${keyword}". It should sound slightly cryptic, very professional, and "Künstler-weird". Use strong words and short sentences.`,
      });
      setManifesto(response.text || '');
    } catch (error) {
      console.error("Manifesto generation failed", error);
      setManifesto("DIE KUNST FINDET IHREN WEG IN DER STILLE DER WERKSTATT.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-10 border-b border-brand-border bg-brand-text text-brand-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full mb-8 marquee-text opacity-5 select-none pointer-events-none">
        MANIFESTO • KUNST • HANDWERK • CUMBERLAND54 • 
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl mb-8 leading-none">Manifesto <br/><span className="text-brand-neon">Maschine</span></h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <input 
            type="text" 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="STICHWORT (z.B. Leder, Beton, Chaos)"
            className="flex-grow bg-transparent border-2 border-brand-bg/20 p-4 text-brand-bg font-display uppercase tracking-widest focus:border-brand-neon outline-none transition-colors"
          />
          <button 
            onClick={generateManifesto}
            disabled={loading}
            className="px-8 py-4 bg-brand-neon text-brand-text font-black uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Generator
          </button>
        </div>

        <AnimatePresence mode="wait">
          {manifesto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="p-12 border-4 border-brand-neon/30 relative"
            >
              <div className="absolute -top-4 -left-4 bg-brand-neon text-brand-text px-3 py-1 font-black text-xs">OFFICIAL VISION</div>
              <p className="text-2xl md:text-4xl font-display font-medium leading-tight italic uppercase">
                "{manifesto}"
              </p>
              <div className="mt-8 pt-8 border-t border-brand-neon/20 flex justify-between items-center text-[10px] uppercase tracking-[0.4em]">
                <span>CUMBERLAND54.ENGINE</span>
                <span>v3.1_LITE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
