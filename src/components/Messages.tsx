import { motion } from "framer-motion";

export default function Messages() {
  return (
    <section className="py-32 md:py-48 bg-bgPrimary relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute -top-40 -right-40 text-[40rem] text-bgSecondary/30 font-serif leading-none select-none pointer-events-none">"</div>
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-32">
          <span className="text-accentSecondary text-sm tracking-widest uppercase mb-4 block">Hridaya Se</span>
          <h2 className="text-5xl md:text-7xl font-serif text-accentPrimary">Sandesh</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 mt-20">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* The offset paper shadow div */}
            <div className="absolute inset-0 bg-bgSecondary/40 rotate-2 rounded-sm shadow-xl transform translate-x-2 translate-y-3"></div>
            
            {/* The main paper div */}
            <div className="relative bg-[#FFFCF8] p-10 md:p-14 rounded-sm shadow-sm border border-black/5 flex flex-col items-center text-center -rotate-1 h-full hover:rotate-0 transition-transform duration-700 group">
              <span className="absolute top-6 left-8 text-7xl font-serif text-accentPrimary/20 leading-none group-hover:text-accentPrimary/30 transition-colors">"</span>
              <div className="w-20 h-20 rounded-full overflow-hidden mb-8 border-2 border-bgSecondary ring-4 ring-bgPrimary shadow-inner relative z-10">
                <img src="/pics/family-pic-2.jpeg" alt="Family Msg 1" className="w-full h-full object-cover" />
              </div>
              <p className="text-textMain/80 italic leading-relaxed font-serif text-xl md:text-2xl mb-12 relative z-10">
                Maa baap ki anmol smriti humare liye kisi mandir se kam nahi. Apko is pacheesvi saalgirah par dher saari shubhkamnaye.
              </p>
              <div className="mt-auto relative z-10">
                <h3 className="text-lg text-textMain tracking-widest uppercase">Beta & Bahu</h3>
                <div className="w-12 h-px bg-accentSecondary/40 mx-auto mt-4"></div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative md:mt-24"
          >
            {/* The offset paper shadow div */}
            <div className="absolute inset-0 bg-bgSecondary/40 -rotate-2 rounded-sm shadow-xl transform -translate-x-2 translate-y-3"></div>
            
            {/* The main paper div */}
            <div className="relative bg-[#FFFCF8] p-10 md:p-14 rounded-sm shadow-sm border border-black/5 flex flex-col items-center text-center rotate-1 h-full hover:rotate-0 transition-transform duration-700 group">
              <span className="absolute top-6 left-8 text-7xl font-serif text-accentPrimary/20 leading-none group-hover:text-accentPrimary/30 transition-colors">"</span>
              <div className="w-20 h-20 rounded-full overflow-hidden mb-8 border-2 border-bgSecondary ring-4 ring-bgPrimary shadow-inner relative z-10">
                <img src="/pics/family-pic-3.jpeg" alt="Family Msg 2" className="w-full h-full object-cover" />
              </div>
              <p className="text-textMain/80 italic leading-relaxed font-serif text-xl md:text-2xl mb-12 relative z-10">
                Jeevan ka sabse sundar safar aapne milkar tay kiya hai. In yadon ko sahaj kar rakhna hi humara farz hai.
              </p>
              <div className="mt-auto relative z-10">
                <h3 className="text-lg text-textMain tracking-widest uppercase">Beti & Damaad</h3>
                <div className="w-12 h-px bg-accentSecondary/40 mx-auto mt-4"></div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      <footer className="text-center mt-48 pb-16 opacity-50 relative z-10 flex flex-col items-center">
        <div className="w-px h-24 bg-gradient-to-b from-textMain/20 to-transparent mb-8"></div>
        <p className="text-xs tracking-[0.3em] uppercase font-bold text-textMain">Saalgirah 2026</p>
      </footer>
    </section>
  );
}
