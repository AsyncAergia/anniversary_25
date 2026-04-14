import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full min-h-[100vh] bg-bgPrimary flex flex-col items-center justify-center overflow-hidden relative">
      
      {/* Background Massive Typography */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none"
      >
        <h1 className="text-[14rem] md:text-[20rem] lg:text-[28rem] text-textMain/[0.03] font-serif leading-none select-none whitespace-nowrap">Yatra</h1>
      </motion.div>
      
      {/* Center Cinematic Portrait */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 w-[85%] max-w-[340px] md:max-w-md lg:max-w-lg aspect-[3/4] p-3 md:p-5 bg-white shadow-2xl border border-black/5 -rotate-1"
      >
        <img 
          src="/pics/family-pic-1.jpeg" 
          alt="Family Portrait" 
          className="w-full h-full object-cover sepia-[.15] grayscale-[.1]" 
        />
        
        {/* Soft elegant overlay inside the frame */}
        <div className="absolute inset-x-5 bottom-5 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
      </motion.div>

      {/* Foreground Title Floating Over Bottom of Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="absolute bottom-[10vh] z-20 flex flex-col items-center text-center px-6"
      >
        <span className="text-white/90 md:text-accentSecondary text-sm md:text-base tracking-[0.4em] uppercase font-bold mb-3 md:mb-6 drop-shadow-md">
          Pachees Varsh Ki
        </span>
        <h2 className="text-6xl md:text-8xl font-serif text-white md:text-textMain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] md:drop-shadow-none">Yatra</h2>
        <p className="mt-6 md:mt-8 text-white/80 md:text-textMain/70 font-light text-sm md:text-lg max-w-sm drop-shadow-md md:drop-shadow-none">
          Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
        </p>
      </motion.div>

    </section>
  );
}
