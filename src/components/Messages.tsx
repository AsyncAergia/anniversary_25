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
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="cursor-pointer group relative"
              onClick={() => setSelectedId(item.id)}
            >
               <motion.div 
                 className="w-72 h-44 bg-[#F2EFE9] border border-black/5 shadow-md flex items-center justify-center p-6 relative"
                 animate={{ rotate: item.rotation }}
                 whileHover={{ scale: 1.05, rotate: 0, zIndex: 10, shadow: "0px 20px 25px -5px rgba(0,0,0,0.1)" }}
               >
                 {/* Red Wax Seal aesthetic detail */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-accentPrimary/80 rounded-full flex items-center justify-center shadow-inner opacity-80 mix-blend-multiply"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 border border-bgPrimary/50 rounded-full flex items-center justify-center -rotate-12"></div>
                 
                 <span className="text-textMain/60 tracking-[0.2em] uppercase text-xs mt-16">{item.author}</span>
               </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Letter Modal */}
      <AnimatePresence>
        {selectedId && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-textMain/20 backdrop-blur-sm">
            {/* Click backdrop to exit */}
            <div className="absolute inset-0" onClick={() => setSelectedId(null)}></div>

            <motion.div 
              layoutId={`envelope-${selectedItem.id}`}
              className="bg-[#FDFBF9] w-full max-w-2xl p-10 md:p-20 shadow-2xl relative z-10 flex flex-col items-center text-center border border-black/5"
            >
              <button 
                className="absolute top-6 right-6 text-textMain/40 hover:text-textMain text-3xl font-light transition-colors"
                onClick={() => setSelectedId(null)}
              >
                &times;
              </button>
              
              <span className="text-8xl font-serif text-accentSecondary/20 leading-none absolute top-10 left-10 select-none pointer-events-none">"</span>
              
              <p className="text-textMain/80 italic leading-relaxed font-serif text-2xl md:text-3xl mb-12 relative z-10 mt-8">
                {selectedItem.message}
              </p>
              
              <div className="mt-auto relative z-10 flex flex-col items-center">
                <div className="w-16 h-px bg-accentPrimary/40 mb-6"></div>
                <h3 className="text-sm text-textMain tracking-[0.2em] font-bold uppercase">{selectedItem.author}</h3>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <footer className="text-center mt-48 pb-16 opacity-50 relative z-10 flex flex-col items-center">
        <div className="w-px h-24 bg-gradient-to-b from-textMain/20 to-transparent mb-8"></div>
        <p className="text-xs tracking-[0.3em] uppercase font-bold text-textMain font-sans">Saalgirah 2026</p>
      </footer>
    </section>
  );
}
