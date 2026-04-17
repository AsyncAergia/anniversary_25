import { motion } from "framer-motion";
import { assetPath } from "../utils/assetPath";

export default function Hero() {
  return (
    <section className="w-full min-h-screen relative flex items-center justify-center overflow-hidden bg-[#1a1410]">
      
      {/* Subtle animated grain/texture overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
      ></div>

      {/* Large decorative "25" watermark — z-[0] so it stays behind all content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
      >
        <span className="text-[20rem] md:text-[30rem] font-serif text-white/[0.03] leading-none select-none">25</span>
      </motion.div>

      {/* Decorative gold corners */}
      <div className="absolute top-8 left-8 w-20 h-20 border-t-2 border-l-2 border-[#C5A059]/30 z-10"></div>
      <div className="absolute top-8 right-8 w-20 h-20 border-t-2 border-r-2 border-[#C5A059]/30 z-10"></div>
      <div className="absolute bottom-8 left-8 w-20 h-20 border-b-2 border-l-2 border-[#C5A059]/30 z-10"></div>
      <div className="absolute bottom-8 right-8 w-20 h-20 border-b-2 border-r-2 border-[#C5A059]/30 z-10"></div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-20 px-8 max-w-6xl mx-auto">
        
        {/* Cropped couple portrait */}
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="w-64 md:w-80 lg:w-96 shrink-0"
        >
          <div className="relative p-3 pb-14 bg-white/10 backdrop-blur-sm border border-white/10 shadow-2xl -rotate-2">
            <img 
              src={assetPath("/pics/trips/lonavla2024/test.jpeg")}
              alt="The Couple"
              className="w-full aspect-[4/5] object-cover object-top sepia-[.1]"
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase">Lonavla, 2024</span>
            </div>
          </div>
        </motion.div>

        {/* Typography block */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="flex flex-col items-center md:items-start text-center md:text-left"
        >
          <div className="h-px w-16 bg-[#C5A059]/60 mb-8"></div>
          
          <span className="text-[#C5A059] text-xs md:text-sm tracking-[0.5em] uppercase font-medium mb-6">
            Pachees Varsh Ki
          </span>
          
          <h1 className="text-7xl md:text-8xl lg:text-[10rem] font-serif text-white/95 leading-[0.85] mb-8 tracking-tight">
            Yatra
          </h1>
          
          <p className="text-white/50 font-light text-base md:text-lg tracking-wide max-w-sm leading-relaxed mb-10">
            Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
          </p>

          <div className="flex items-center gap-6">
            <div className="h-px w-12 bg-[#C5A059]/40"></div>
            <span className="text-[#C5A059]/70 text-[11px] tracking-[0.4em] uppercase">2001 — 2026</span>
            <div className="h-px w-12 bg-[#C5A059]/40"></div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#C5A059]/50"></div>
      </motion.div>

    </section>
  );
}
