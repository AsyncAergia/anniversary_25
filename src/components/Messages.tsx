import { motion } from "framer-motion";

export default function Messages() {
  return (
    <section className="py-24 md:py-32 bg-bgPrimary">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl text-accentPrimary mb-4">Sandesh</h2>
          <p className="text-textMain/70 text-lg">Parivar walo ke kuch dil se nikle shabd.</p>
        </div>

        <div className="space-y-24">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex flex-col items-center text-center gap-8 bg-white/40 p-8 md:p-16 rounded-sm border border-accentSecondary/10"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
              <img src="/pics/family-pic-2.jpeg" alt="Family Msg 1" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl text-textMain font-serif">Beta & Bahu</h3>
            <p className="text-textMain/80 italic leading-relaxed max-w-2xl font-sans text-lg">
              "Maa baap ki anmol smriti humare liye kisi mandir se kam nahi. Apko is pacheesvi saalgirah par dher saari shubhkamnaye. Apka pyar humesha aisa hi bana rahe."
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex flex-col items-center text-center gap-8 bg-white/40 p-8 md:p-16 rounded-sm border border-accentSecondary/10"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
              <img src="/pics/family-pic-3.jpeg" alt="Family Msg 2" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl text-textMain font-serif">Beti & Damaad</h3>
            <p className="text-textMain/80 italic leading-relaxed max-w-2xl font-sans text-lg">
              "Jeevan ka sabse sundar safar aapne milkar tay kiya hai. In yadon ko sahaj kar rakhna hi humara farz hai. Pyaari Maa aur Papa ko badhai."
            </p>
          </motion.div>
        </div>
      </div>
      
      <footer className="text-center mt-32 pb-12 opacity-60">
        <p className="text-sm tracking-widest uppercase">Saalgirah 2026</p>
      </footer>
    </section>
  );
}
