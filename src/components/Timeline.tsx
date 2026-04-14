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
    ],
    displayClasses: [
      "w-full aspect-[3/4] object-cover rotate-[-2deg]",
      "absolute -bottom-8 -right-8 w-2/3 aspect-square object-cover rotate-[4deg] shadow-2xl"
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
    ],
    displayClasses: [
      "w-full aspect-square object-cover rotate-[1deg]",
      "absolute -left-12 top-10 w-3/4 aspect-[4/5] object-cover -rotate-[3deg] shadow-2xl"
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
    ],
    displayClasses: [
      "w-full aspect-[4/3] object-cover -rotate-[1deg]"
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
    ],
    displayClasses: [
      "w-full aspect-[4/5] object-cover rotate-[2deg]",
      "absolute -bottom-10 -left-6 w-3/4 aspect-square object-cover -rotate-[4deg] shadow-2xl"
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
    ],
    displayClasses: [
      "w-full aspect-square object-cover -rotate-[2deg]",
      "absolute -right-8 -top-8 w-3/4 aspect-square object-cover rotate-[3deg] shadow-2xl"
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
    ],
    displayClasses: [
      "w-full aspect-[4/5] object-cover rotate-[1deg]",
      "absolute -bottom-12 right-0 w-2/3 aspect-square object-cover -rotate-[2deg] shadow-2xl"
    ]
  },
  { 
    id: '25th_anniversary', 
    title: 'Pachisvi Saalgirah', 
    subtitle: 'Aaj Se Nayi Shuruaat', 
    year: '2026',
    images: [],
    displayClasses: []
  }
];

export default function Timeline() {
  const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [] as string[], currentIndex: 0 });

  const openLightbox = (images: string[], index: number = 0) => {
    if (images.length === 0) return;
    setLightboxState({ isOpen: true, images, currentIndex: index });
  };

  return (
    <section className="py-24 md:py-48 bg-bgPrimary relative z-10">
      <div className="container mx-auto px-6 max-w-6xl relative">
        <div className="text-center mb-32 md:mb-48">
          <h2 className="text-5xl md:text-7xl font-serif text-accentPrimary mb-8">Yatra</h2>
          <p className="text-textMain/60 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
            Jeevan ke kuch khas panno se, jahan waqt ne sabse sundar tasveerein kheechi. Sabhi tasveerein dekhne ke liye click karein.
          </p>
        </div>

        {/* Central Spine - High Contrast Solid Accent Primary */}
        <div className="absolute left-[36px] md:left-1/2 top-48 bottom-0 w-[2px] bg-accentPrimary md:-translate-x-1/2 z-0"></div>

        <div className="flex flex-col gap-32 md:gap-40 xl:gap-56 relative -left-3 md:left-0">
          {milestones.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center md:items-center relative z-10 w-full`}
              >
                {/* Text Block */}
                <div className={`w-[90%] pl-20 md:w-1/2 md:pl-0 flex flex-col ${isEven ? 'md:items-end md:pr-16 md:text-right' : 'md:items-start md:pl-16 md:text-left'} items-start justify-center`}>
                  <div className="flex items-baseline gap-4 mb-2 opacity-80">
                    <span className="text-accentSecondary text-sm tracking-[0.2em] uppercase font-bold">{item.year}</span>
                    <div className="h-px w-8 bg-accentSecondary/50"></div>
                  </div>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl text-textMain font-serif leading-tight mb-4">{item.title}</h3>
                  <span className="text-textMain/70 tracking-[0.15em] text-sm md:text-base uppercase max-w-[280px] leading-relaxed">{item.subtitle}</span>
                </div>

                {/* Center Node on Spine */}
                <div className="absolute left-[36px] md:left-1/2 top-10 md:top-1/2 -translate-y-1/2 -translate-x-[5px] md:-translate-x-1/2 w-4 h-4 rounded-full bg-accentPrimary z-20"></div>

                {/* Images Cluster */}
                <div className={`w-full mt-10 md:mt-0 md:w-1/2 p-6 md:p-12 relative flex justify-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                  {item.images.length > 0 ? (
                    <div 
                      className="relative w-full max-w-[320px] md:max-w-[400px] cursor-pointer group"
                      onClick={() => openLightbox(item.images, 0)}
                    >
                      <div className="absolute -inset-4 md:-inset-10 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="bg-bgPrimary/90 backdrop-blur-sm text-textMain text-xs font-bold tracking-widest px-6 py-3 rounded-full uppercase shadow-xl whitespace-nowrap">View Gallery ({item.images.length})</span>
                      </div>
                      
                      {item.displayClasses.map((className, i) => {
                        const imgSrc = item.images.length > i ? item.images[i] : item.images[0];
                        return (
                          <div key={i} className={i === 0 ? "relative" : className.split("w-w")[0]}>
                            <img 
                              src={imgSrc} 
                              alt={`${item.title} image`} 
                              loading="lazy"
                              className={`${i === 0 ? className : className} sepia-[.15] grayscale-[.2] border-[4px] md:border-8 border-textMain shadow-xl hover:z-30 transition-transform duration-700 hover:scale-[1.02] bg-textMain`} 
                            />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    // The 25th Anniversary Placeholder
                    <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center border-2 border-dashed border-accentSecondary/50 bg-bgPrimary rotate-[2deg]">
                      <span className="text-accentSecondary/70 font-serif italic text-xl">Tasveeren aani baaki hain...</span>
                    </div>
                  )}
                </div>

              </motion.div>
            )
          })}
        </div>
      </div>
      
      <div className="flex justify-center mt-48">
        <div className="w-px h-32 bg-accentPrimary opacity-70"></div>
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
