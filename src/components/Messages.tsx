import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const sandeshList = [
  {
    id: 1,
    author: "Beta & Bahu",
    message: "Maa baap ki anmol smriti humare liye kisi mandir se kam nahi. Apko is pacheesvi saalgirah par dher saari shubhkamnaye. Pyar aur ashirwad humesha bana rahe.",
    rotation: -4,
  },
  {
    id: 2,
    author: "Beti & Damaad",
    message: "Jeevan ka sabse sundar safar aapne milkar tay kiya hai. In yadon ko sahaj kar rakhna hi humara farz hai. Pyaari Maa aur Papa ko badhai.",
    rotation: 3,
  },
  {
    id: 3,
    author: "Apne Aur Parivar",
    message: "Khushi ke is paavan parv par sampoorna parivaar ki sadbhavnayein. Aapka marg humesha prakashmay rahe.",
    rotation: -2,
  }
];

export default function Messages() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedItem = sandeshList.find(x => x.id === selectedId);

  return (
    <section className="py-32 md:py-48 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-32">
          <span className="text-accentSecondary text-sm tracking-widest uppercase mb-4 block font-bold">Hridaya Se</span>
          <h2 className="text-5xl md:text-7xl font-serif text-textMain">Sandesh</h2>
        </div>

        {/* Dynamic Messy Desk Layout */}
        <div className="flex flex-wrap justify-center place-items-center gap-12 relative min-h-[400px]">
          {sandeshList.map((item) => (
            <motion.div 
              layoutId={`envelope-${item.id}`}
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ layout: { duration: 0.25, ease: "easeOut" }, duration: 0.8, ease: "easeOut" }}
              className="cursor-pointer group relative"
              onClick={() => setSelectedId(item.id)}
            >
               <motion.div 
                 className="w-72 h-44 bg-white border border-black/10 shadow-lg flex flex-col items-center justify-center p-6 relative overflow-hidden"
                 animate={{ rotate: item.rotation }}
                 whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, boxShadow: "0px 20px 25px -5px rgba(0,0,0,0.1)" }}
               >
                 {/* Elegant quote aesthetic replacing the weird circle */}
                 <span className="text-6xl text-accentSecondary/10 font-serif absolute -top-2 left-4 select-none">"</span>
                 
                 <div className="h-px w-12 bg-accentSecondary/30 mb-4 mt-4"></div>
                 <span className="text-textMain/80 tracking-[0.2em] font-serif uppercase text-sm">{item.author}</span>
                 <div className="h-px w-12 bg-accentSecondary/30 mt-4"></div>
                 
                 <span className="text-[10px] uppercase tracking-widest text-textMain/40 mt-8 group-hover:text-accentSecondary transition-colors">Click to read</span>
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
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedId(null)}></div>

            <motion.div 
              layoutId={`envelope-${selectedItem.id}`}
              transition={{ layout: { duration: 0.25, ease: "easeOut" } }}
              className="bg-white w-full max-w-2xl p-10 md:p-20 shadow-2xl relative z-10 flex flex-col items-center text-center border border-black/5"
            >
              <button 
                className="absolute top-6 right-6 text-textMain/40 hover:text-textMain text-4xl font-light transition-colors"
                onClick={() => setSelectedId(null)}
              >
                &times;
              </button>
              
              <span className="text-8xl font-serif text-accentSecondary/20 leading-none absolute top-6 left-6 select-none pointer-events-none">"</span>
              
              <p className="text-textMain/90 italic leading-relaxed font-serif text-2xl md:text-3xl mb-12 relative z-10 mt-8 px-4">
                {selectedItem.message}
              </p>
              
              <div className="mt-auto relative z-10 flex flex-col items-center">
                <div className="w-16 h-px bg-accentPrimary/40 mb-6"></div>
                <h3 className="text-sm text-textMain tracking-[0.2em] font-bold uppercase">{selectedItem.author}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
