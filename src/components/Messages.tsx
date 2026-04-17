import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const sandeshList = [
  {
    id: 1,
    author: "Beta & Beti",
    message: `Mummy & Papa, aap dono ka combo honestly iconic hai — thodi nok-jhok, thodi masti, aur full-on teamwork.

Har photo mein ek alag story hai, aur har memory mein aap dono ka vibe alag hi level ka hai ♦

Bas aise hi haste raho, mazaak karte raho, aur life ko full enjoy karte raho — together, as always ♥`,
    rotation: -3,
    pattern: "radial-gradient(circle at 20% 80%, rgba(197,160,89,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(179,106,94,0.06) 0%, transparent 50%)",
    accent: "#C5A059",
  },
  {
    id: 2,
    author: "Abha & Piyush",
    message: `25 saal ka safar hai, lekin lagta hai abhi kal ki si baat ho...
Kyunki mohabbat ho toh har lamha nayi shuruaat ho...

Filmo jaisi hai aapki jodi — har scene mein kabhi pyar toh kabhi takrar...
Ramanand Bhaiya and Kanchan Bhabhi — aap ho hum sabke liye superstar!

— 25 years down and forever to go —`,
    rotation: 2.5,
    pattern: "radial-gradient(circle at 70% 70%, rgba(179,106,94,0.08) 0%, transparent 50%), radial-gradient(circle at 30% 30%, rgba(197,160,89,0.06) 0%, transparent 50%)",
    accent: "#B36A5E",
  },
  {
    id: 3,
    author: "Shradha & Puneet",
    message: `Pachees saal ka safar hai... par aaj bhi lagta hai jaise kahani abhi shuru hui ho.

Aap dono ka saath hamesha itna halka aur khushgawar lagta hai, jaise har din bas ek dusre ke saath rehna hi kaafi ho.

Aapke sath har mulaqat mein wahi apnapan, jaise waqt kabhi beeta hi na ho...

Aap dono ki jodi sach mein khoobsurat hai — bilkul simple, bilkul asli, bilkul dil se!

— 25 years down... aur aage ka har saal aur bhi pyaara ho —`,
    rotation: -2,
    pattern: "radial-gradient(circle at 50% 50%, rgba(197,160,89,0.06) 0%, transparent 60%), linear-gradient(135deg, rgba(179,106,94,0.04) 0%, transparent 50%)",
    accent: "#C5A059",
  },
  {
    id: 4,
    author: "Nitisha",
    message: `Here's to my chotha mama — the polished, disciplined, mannered version...

Bachon ka fav mama! Love the chemistry aap aur Mami 25 saalon se share karte aa rahe ho — isharon isharon mein baatein karna, muskurana...

Next note with some more added lines in ur 50th, Mama! ♥`,
    rotation: 1.5,
    pattern: "radial-gradient(circle at 30% 70%, rgba(179,106,94,0.07) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(197,160,89,0.05) 0%, transparent 50%)",
    accent: "#B36A5E",
  }
];

// SVG decorative corner motif
const FloralCorner = ({ className, color }: { className?: string; color: string }) => (
  <svg className={className} width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 55C5 55 10 35 25 25C40 15 55 5 55 5" stroke={color} strokeWidth="0.5" opacity="0.4"/>
    <path d="M5 45C5 45 15 30 25 25C35 20 50 10 50 10" stroke={color} strokeWidth="0.5" opacity="0.3"/>
    <circle cx="25" cy="25" r="3" fill={color} opacity="0.15"/>
    <circle cx="15" cy="35" r="1.5" fill={color} opacity="0.2"/>
    <circle cx="35" cy="15" r="1.5" fill={color} opacity="0.2"/>
    <path d="M20 30C20 30 22 26 25 25C28 24 30 20 30 20" stroke={color} strokeWidth="0.5" opacity="0.3"/>
  </svg>
);

export default function Messages() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedItem = sandeshList.find(x => x.id === selectedId);

  return (
    <section className="py-32 md:py-48 bg-bgPrimary relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A059' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
      ></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-24 md:mb-32">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-px w-16 bg-accentSecondary/30"></div>
            <span className="text-accentSecondary text-xs tracking-[0.4em] uppercase font-bold">Hridaya Se</span>
            <div className="h-px w-16 bg-accentSecondary/30"></div>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif text-textMain">Sandesh</h2>
        </div>

        {/* Scattered Envelope Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12 place-items-center relative min-h-[400px]">
          {sandeshList.map((item, idx) => (
            <motion.div
              layoutId={`envelope-${item.id}`}
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ layout: { duration: 0.25, ease: "easeOut" }, duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
              className="cursor-pointer group relative"
              onClick={() => setSelectedId(item.id)}
            >
              <motion.div
                className="w-72 md:w-80 h-48 md:h-52 relative overflow-hidden border shadow-lg hover:shadow-2xl transition-shadow duration-500"
                style={{ 
                  borderColor: `${item.accent}30`,
                  backgroundImage: item.pattern,
                  backgroundColor: "#FDFBF7",
                }}
                animate={{ rotate: item.rotation }}
                whileHover={{ scale: 1.02, rotate: 0, zIndex: 10 }}
              >
                {/* Gold foil border inset */}
                <div className="absolute inset-[6px] border border-dashed pointer-events-none" style={{ borderColor: `${item.accent}20` }}></div>
                
                {/* Decorative corners */}
                <FloralCorner className="absolute top-1 left-1" color={item.accent} />
                <FloralCorner className="absolute bottom-1 right-1 rotate-180" color={item.accent} />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
                  <span className="text-5xl font-serif leading-none mb-3 select-none" style={{ color: `${item.accent}50` }}>"</span>
                  <div className="h-px w-10 mb-4" style={{ backgroundColor: `${item.accent}40` }}></div>
                  <span className="text-textMain/80 tracking-[0.25em] font-serif uppercase text-sm">{item.author}</span>
                  <div className="h-px w-10 mt-4" style={{ backgroundColor: `${item.accent}40` }}></div>
                  <span className="text-[9px] uppercase tracking-[0.3em] mt-6 group-hover:tracking-[0.5em] transition-all duration-700" style={{ color: `${item.accent}90` }}>
                    Padhein →
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Letter Modal */}
      <AnimatePresence mode="wait">
        {selectedId && selectedItem && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedId(null)}></div>

            <motion.div
              layoutId={`envelope-${selectedItem.id}`}
              transition={{ layout: { duration: 0.25, ease: "easeOut" } }}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto p-10 md:p-16 shadow-2xl relative z-10 flex flex-col items-center text-center border"
              style={{
                borderColor: `${selectedItem.accent}30`,
                backgroundImage: selectedItem.pattern,
                backgroundColor: "#FDFBF7",
              }}
            >
              {/* Inset border */}
              <div className="absolute inset-3 border border-dashed pointer-events-none" style={{ borderColor: `${selectedItem.accent}15` }}></div>

              <FloralCorner className="absolute top-2 left-2" color={selectedItem.accent} />
              <FloralCorner className="absolute bottom-2 right-2 rotate-180" color={selectedItem.accent} />
              <FloralCorner className="absolute top-2 right-2 -scale-x-100" color={selectedItem.accent} />
              <FloralCorner className="absolute bottom-2 left-2 scale-x-[-1] rotate-180" color={selectedItem.accent} />

              <button
                className="absolute top-6 right-6 text-textMain/40 hover:text-textMain text-3xl font-light transition-colors z-20"
                onClick={() => setSelectedId(null)}
              >
                &times;
              </button>

              <span className="text-8xl font-serif leading-none absolute top-8 left-10 select-none pointer-events-none" style={{ color: `${selectedItem.accent}50` }}>"</span>

              <p className="text-textMain/85 italic leading-relaxed font-serif text-lg md:text-xl mb-10 relative z-10 mt-8 px-4 whitespace-pre-line">
                {selectedItem.message}
              </p>

              <div className="mt-auto relative z-10 flex flex-col items-center">
                <div className="w-16 h-px mb-5" style={{ backgroundColor: `${selectedItem.accent}50` }}></div>
                <h3 className="text-xs text-textMain tracking-[0.25em] font-bold uppercase">{selectedItem.author}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
