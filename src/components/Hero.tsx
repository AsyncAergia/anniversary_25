import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full h-screen relative flex items-center justify-center overflow-hidden bg-textMain">
      
      {/* Absolute Fullscreen Image Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/pics/trips/lonavla2024/lonavala2024-bride-and-groom-3.jpeg" 
          alt="Family Hero" 
          className="w-full h-full object-cover object-[center_30%]" 
        />
        {/* Heavy Vignette gradient to guarantee white text contrast */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/80"></div>
      </div>

      {/* Foreground Text Floating directly in Center */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-4xl"
      >
        <span className="text-white/90 text-sm md:text-base tracking-[0.4em] uppercase font-bold mb-6 drop-shadow-lg">
          Pachees Varsh Ki
        </span>
        <h1 className="text-7xl md:text-[8rem] lg:text-[10rem] font-serif text-white leading-none drop-shadow-2xl">
          Yatra
        </h1>
        
        <div className="w-px h-24 bg-accentSecondary/80 mx-auto mt-12 md:mt-16 mb-8"></div>
        
        <p className="text-white/80 font-light text-lg md:text-xl tracking-wide max-w-md">
          Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
        </p>
      </motion.div>

    </section>
  );
}
