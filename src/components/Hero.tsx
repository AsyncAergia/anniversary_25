import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/pics/family-pic-1.jpeg" 
          alt="Family" 
          className="w-full h-full object-cover opacity-70 sepia-[.3]" 
        />
        <div className="absolute inset-0 bg-bgPrimary/70 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bgPrimary"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative z-10 text-center px-6"
      >
        <span className="text-accentSecondary text-sm md:text-base tracking-widest uppercase mb-4 block">Pachees Varsh ki</span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-textMain mb-6">Yatra</h1>
        <p className="text-textMain/80 text-lg md:text-xl max-w-lg mx-auto font-light">
          Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
        </p>
      </motion.div>
    </section>
  );
}
