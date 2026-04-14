import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-bgPrimary flex flex-col md:flex-row items-center justify-center overflow-hidden">
      
      {/* Left side: Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left px-10 py-20 md:py-0 relative z-10"
      >
        <div className="max-w-xl mx-auto md:ml-auto md:mr-16">
          <span className="text-accentSecondary text-sm md:text-base tracking-[0.3em] font-medium uppercase block mb-6">
            Pachees Varsh Ki
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl text-textMain font-serif mb-8 leading-tight">
            Yatra
          </h1>
          <p className="text-textMain/70 text-lg md:text-xl font-light leading-relaxed mb-12">
            Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
          </p>
          <div className="h-px w-24 bg-accentSecondary/50 mt-4 mx-auto md:mx-0"></div>
        </div>
      </motion.div>

      {/* Right side: Image Content */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="w-full md:w-1/2 h-[50vh] md:h-screen relative p-6 md:p-12 lg:p-24 bg-bgSecondary/20 flex items-center justify-center"
      >
        <div className="relative w-full h-full max-w-lg mx-auto shadow-2xl bg-white p-4 pb-16 rotate-2 rounded-sm border border-black/5">
           <img 
            src="/pics/family-pic-1.jpeg" 
            alt="Family Hero" 
            className="w-full h-full object-contain md:object-cover sepia-[.1]" 
          />
        </div>
      </motion.div>

    </section>
  );
}
