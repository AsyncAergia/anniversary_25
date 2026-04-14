import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-bgPrimary flex flex-col md:flex-row items-center justify-center overflow-hidden">
      
      {/* Left side: Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-1/2 flex flex-col items-center justify-center text-center px-10 py-20 md:py-0 relative z-10"
      >
        <div className="max-w-xl mx-auto">
          {/* Decorative Divider */}
          <div className="h-px w-16 bg-accentSecondary mx-auto mb-8 opacity-70"></div>
          
          <span className="text-accentSecondary text-sm md:text-base tracking-[0.3em] font-medium uppercase block mb-6">
            Pachees Varsh Ki
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-textMain font-serif mb-8 leading-tight tracking-tight">
            Yatra
          </h1>
          <p className="text-textMain/70 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-sm mx-auto">
            Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
          </p>
          
          <div className="h-px w-16 bg-accentSecondary/50 mt-8 mx-auto"></div>
        </div>
      </motion.div>

      {/* Right side: Image Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="w-full md:w-1/2 h-[50vh] md:h-screen relative p-6 md:p-12 lg:p-16 flex items-center justify-center bg-bgPrimary"
      >
        <div className="relative w-full h-full max-w-lg lg:max-w-2xl mx-auto shadow-2xl p-4 pb-16 md:p-6 md:pb-20 -rotate-2 rounded-sm border border-textMain/10 bg-white">
           <img 
            src="/pics/family-pic-1.jpeg" 
            alt="Family Hero" 
            className="w-full h-full object-cover sepia-[.15] grayscale-[.1]" 
          />
        </div>
      </motion.div>

    </section>
  );
}
