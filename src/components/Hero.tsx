import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-textMain">
      <motion.div 
        className="absolute inset-0 z-0 origin-top"
        style={{ y: yImage }}
      >
        <img 
          src="/pics/family-pic-1.jpeg" 
          alt="Family Background" 
          className="w-full h-full object-cover object-[center_30%] sepia-[.3] grayscale-[.2]" 
        />
        {/* Soft, deep vignette to ensure readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-textMain via-textMain/40 to-textMain/80 mix-blend-multiply"></div>
        {/* Bottom fade into the next section */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bgPrimary to-transparent"></div>
      </motion.div>
      
      <motion.div 
        className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
        style={{ opacity: opacityText }}
      >
        <div className="flex flex-col items-center px-10 py-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} // smooth, non-bouncy
            className="text-center relative"
          >
            {/* Minimal line embellishment */}
            <div className="h-px w-16 bg-accentSecondary mx-auto mb-8 opacity-70"></div>
            
            <span className="text-accentSecondary text-sm md:text-base tracking-[0.3em] font-medium uppercase block mb-6">
              Pachees Varsh Ki
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl text-bgPrimary font-serif mb-8 drop-shadow-xl select-none">
              Yatra
            </h1>
            <p className="text-bgSecondary text-lg md:text-xl md:text-2xl max-w-xl mx-auto font-light leading-relaxed">
              Ek shant anubhav ki shuruaat, smritiyon ke darpan mein.
            </p>
            
            <div className="h-px w-16 bg-accentSecondary mx-auto mt-12 opacity-70"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
