import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "./Lightbox";

const milestones = [
  { 
    id: 'sagai', 
    title: 'Sagai', 
    subtitle: 'Shuruaat Ke Pal', 
    year: '2001',
    images: [
      '/pics/engagement/engagement-1.jpeg',
      '/pics/engagement/engagement-2.jpeg'
    ]
  },
  { 
    id: 'haldi', 
    title: 'Haldi', 
    subtitle: 'Rang Aur Umang', 
    year: '2001',
    images: [
      '/pics/haldi/haldi-bride.jpeg',
      '/pics/haldi/haldi-groom.jpeg'
    ]
  },
  { 
    id: 'sangeet', 
    title: 'Sangeet', 
    subtitle: 'Suro Ki Dhara', 
    year: '2001',
    images: [
      '/pics/sangeet/sangeet-bride&groom.jpeg',
      '/pics/sangeet/sangeet-bride.jpeg',
      '/pics/sangeet/sangeet-groom.jpeg'
    ]
  },
  { 
    id: 'vivah', 
    title: 'Vivah', 
    subtitle: 'Saat Phero Ka Bandhan', 
    year: '2001',
    images: [
      '/pics/marriage/marriage-1.jpeg',
      '/pics/marriage/marriage-2.jpeg',
      '/pics/marriage/marriage-3.jpeg',
      '/pics/marriage/marriage-4.jpeg',
      '/pics/marriage/marriage-5.jpeg',
      '/pics/marriage/marriage-6.jpeg',
      '/pics/marriage/marriage-7.jpeg',
      '/pics/marriage/marriage-8.jpeg',
      '/pics/marriage/marriage-9.jpeg',
      '/pics/marriage/marriage-10.jpeg',
      '/pics/marriage/marriage-bride-1.jpeg',
      '/pics/marriage/marriage-bride-2.jpeg',
      '/pics/marriage/marriage-groom.jpeg'
    ]
  },
  { 
    id: 'madhumas', 
    title: 'Madhumas', 
    subtitle: 'Pyar Ka Safar',
    year: '2001',
    images: [
      '/pics/honeymoon/honeymoon-1.jpeg',
      '/pics/honeymoon/honeymoon-2.jpeg',
      '/pics/honeymoon/honeymoon-3.jpeg',
      '/pics/honeymoon/honeymoon-4.jpeg',
      '/pics/honeymoon/honeymoon-5.jpeg',
      '/pics/honeymoon/honeymoon-6.jpeg',
      '/pics/honeymoon/honeymoon-7.jpeg',
      '/pics/honeymoon/marriage-night-1.jpeg',
      '/pics/honeymoon/marriage-night-2.jpeg',
      '/pics/honeymoon/marriage-night-3.jpeg'
    ]
  },
  { 
    id: 'anniversary2019', 
    title: 'Khas Saalgirah', 
    subtitle: 'Waqt Ki Yaadein', 
    year: '2019',
    images: [
      '/pics/anniversary/anniversary2019-1.jpeg.jpeg',
      '/pics/anniversary/anniversary2019-2.jpeg',
      '/pics/anniversary/anniversary2019-3.jpeg',
      '/pics/anniversary/anniversary2019-4.jpeg',
    ]
  },
  { 
    id: '25th_anniversary', 
    title: 'Pachisvi Saalgirah', 
    subtitle: 'Aaj Se Nayi Shuruaat', 
    year: '2026',
    images: []
  }
];

export default function Timeline() {
  const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [] as string[], currentIndex: 0 });

  const openLightbox = (images: string[], index: number = 0) => {
    if (images.length === 0) return;
    setLightboxState({ isOpen: true, images, currentIndex: index });
  };

  return (
    // Changed background to pure white to establish a clean, completely contrast-separated block from the Pink-ivory Hero
    <section className="py-24 md:py-48 bg-white relative">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-32 md:mb-48">
          <h2 className="text-5xl md:text-7xl font-serif text-accentPrimary mb-8">Yatra</h2>
          <p className="text-textMain/60 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
            Jeevan ke kuch khas panno se, jahan waqt ne sabse sundar tasveerein kheechi. Sabhi tasveerein dekhne ke liye click karein.
          </p>
        </div>

        {/* Central Spine - High-contrast line explicitly set to display block on ALL screens */}
        <div className="absolute left-[36px] md:left-1/2 top-48 bottom-0 w-[3px] bg-accentPrimary md:-translate-x-1/2 z-0 block"></div>

        <div className="flex flex-col gap-40 xl:gap-56 relative left-0">
          {milestones.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center relative w-full`}
              >
                {/* Text Block */}
                <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:pr-24 md:text-right' : 'md:items-start md:pl-24 md:text-left'} items-center justify-center text-center mb-16 md:mb-0 relative z-10 bg-white/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-6 md:p-0 rounded-sm`}>
                  <div className="flex items-center gap-4 mb-2 opacity-80 justify-center">
                    <span className="text-accentSecondary text-sm tracking-[0.2em] uppercase font-bold">{item.year}</span>
                    <div className="h-px w-12 bg-accentSecondary/50"></div>
                  </div>
                  <h3 className="text-5xl md:text-6xl text-textMain font-serif leading-tight mb-4 drop-shadow-sm">{item.title}</h3>
                  <span className="text-textMain/70 tracking-[0.15em] text-sm md:text-base uppercase max-w-[280px] leading-relaxed">{item.subtitle}</span>
                </div>

                {/* Center Solid Node on Spine */}
                <div className="absolute left-[36px] md:left-1/2 top-[20%] md:top-1/2 -translate-y-1/2 -translate-x-[4px] md:-translate-x-1/2 w-5 h-5 rounded-full bg-accentSecondary ring-[6px] ring-white z-20 shadow-md"></div>

                {/* Images Cluster */}
                <div className={`w-full md:w-1/2 relative flex justify-center ${isEven ? 'md:justify-start' : 'md:justify-end'} px-12 md:px-24`}>
                  {item.images.length > 0 ? (
                    <div 
                      className="relative w-full max-w-[280px] md:max-w-[340px] cursor-pointer group"
                      onClick={() => openLightbox(item.images, 0)}
                    >
                      <div className="absolute inset-0 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="bg-textMain/90 backdrop-blur-md text-bgPrimary text-xs font-bold tracking-widest px-6 py-3 rounded-full uppercase shadow-xl whitespace-nowrap">View Gallery ({item.images.length})</span>
                      </div>
                      
                      {/* Blank Black Offset Frame (Restored Aesthetic) */}
                      <motion.div 
                         className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} w-[90%] aspect-square z-0 shadow-2xl bg-textMain`}
                         initial={{ rotate: 0 }}
                         whileInView={{ rotate: isEven ? 8 : -8 }}
                         transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      ></motion.div>

                      {/* Primary Foreground Image */}
                      <motion.div 
                        className="relative z-10 shadow-2xl"
                        initial={{ rotate: 0 }}
                        whileInView={{ rotate: isEven ? -3 : 4 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      >
                         <img 
                           src={item.images[0]} 
                           alt={`${item.title} main`} 
                           className="w-full aspect-[4/5] object-cover border-[10px] border-textMain bg-textMain sepia-[.1] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                         />
                      </motion.div>
                    </div>
                  ) : (
                    // 25th Anniversary Placeholder
                    <div className="relative w-full max-w-[280px] md:max-w-[340px] aspect-square flex flex-col items-center justify-center border-[4px] border-dashed border-accentSecondary/50 bg-bgPrimary rotate-[2deg] shadow-lg">
                      <span className="text-accentSecondary text-4xl font-serif block mb-3">25</span>
                      <span className="text-accentSecondary/80 font-sans tracking-widest uppercase text-xs">Tasveeren Jaldi...</span>
                    </div>
                  )}
                </div>

              </motion.div>
            )
          })}
        </div>
      </div>
      
      <div className="flex justify-center mt-48">
        <div className="w-[3px] h-32 bg-gradient-to-b from-accentPrimary to-transparent opacity-80"></div>
      </div>

      <Lightbox 
        isOpen={lightboxState.isOpen}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onClose={() => setLightboxState(prev => ({ ...prev, isOpen: false }))}
        onNavigate={(idx) => setLightboxState(prev => ({ ...prev, currentIndex: idx }))}
      />
    </section>
  );
}
