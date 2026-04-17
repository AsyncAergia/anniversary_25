import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "./Lightbox";
import { assetPath } from "../utils/assetPath";

const milestones = [
  { id: 'sagai', title: 'Sagai', subtitle: 'Shuruaat Ke Pal', year: '2001', images: ['/pics/engagement/engagement-1.jpeg', '/pics/engagement/engagement-2.jpeg'] },
  { id: 'haldi', title: 'Haldi', subtitle: 'Rang Aur Umang', year: '2001', images: ['/pics/haldi/haldi-bride.jpeg', '/pics/haldi/haldi-groom.jpeg'] },
  { id: 'sangeet', title: 'Sangeet', subtitle: 'Suro Ki Dhara', year: '2001', images: ['/pics/sangeet/sangeet-bride-and-groom.jpeg', '/pics/sangeet/sangeet-bride.jpeg', '/pics/sangeet/sangeet-groom.jpeg'] },
  { id: 'vivah', title: 'Vivah', subtitle: 'Saat Phero Ka Bandhan', year: '2001', images: ['/pics/marriage/marriage-2.jpeg', '/pics/marriage/marriage-1.jpeg', '/pics/marriage/marriage-3.jpeg', '/pics/marriage/marriage-4.jpeg', '/pics/marriage/marriage-5.jpeg', '/pics/marriage/marriage-6.jpeg'] },
  { id: 'madhumas', title: 'Madhumas', subtitle: 'Pyar Ka Safar', year: '2001', images: ['/pics/honeymoon/marriage-night-3.jpeg', '/pics/honeymoon/honeymoon-1.jpeg', '/pics/honeymoon/honeymoon-2.jpeg', '/pics/honeymoon/honeymoon-3.jpeg', '/pics/honeymoon/honeymoon-4.jpeg', '/pics/honeymoon/marriage-night-1.jpeg', '/pics/honeymoon/marriage-night-2.jpeg'] },
  { id: 'anniversary2019', title: 'Khas Saalgirah', subtitle: 'Waqt Ki Yaadein', year: '2019', images: ['/pics/anniversary/anniversary2019-1.jpeg.jpeg', '/pics/anniversary/anniversary2019-2.jpeg', '/pics/anniversary/anniversary2019-3.jpeg'] },
  { id: '25th_anniversary', title: 'Pachisvi Saalgirah', subtitle: 'Aaj Se Nayi Shuruaat', year: '2026', images: [] }
];

export default function Timeline() {
  const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [] as string[], currentIndex: 0 });

  return (
    <section className="py-20 md:py-32 bg-bgPrimary relative overflow-hidden">

      {/* Central Spine — starts after the header block so it doesn't intersect title text */}
      <div
        style={{ width: "2px", background: "linear-gradient(to bottom, transparent, #C5A059 2%, #C5A059 98%, transparent)", left: "50%", transform: "translateX(-50%)" }}
        className="hidden md:block absolute top-[280px] bottom-0 z-0"
      ></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Section header */}
        <div className="text-center mb-20 md:mb-28 relative">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-px w-16 bg-accentSecondary/30"></div>
            <span className="text-accentSecondary text-xs tracking-[0.4em] uppercase font-bold">Smritiyon Ka Safar</span>
            <div className="h-px w-16 bg-accentSecondary/30"></div>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif text-accentPrimary mb-6">Yatra</h2>
          <p className="text-textMain/50 text-base md:text-lg font-light tracking-wide max-w-md mx-auto">
            Sabhi tasveerein dekhne ke liye click karein.
          </p>
        </div>

        {/* Timeline items — reduced gap from gap-48 to gap-28 for tighter composition */}
        <div className="flex flex-col gap-28 md:gap-36 relative">
          {milestones.map((item, index) => {
            const isEven = index % 2 === 0;
            const rotations = [-3, 4, -2];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center relative w-full`}
              >

                {/* Center Node — solid white backing ensures spine terminates at the node, not through it */}
                <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none z-20">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-7 h-7 rounded-full bg-bgPrimary"></div>
                    <div className="relative w-3.5 h-3.5 rounded-full bg-accentSecondary shadow-md"></div>
                  </div>
                </div>

                {/* Text Block */}
                <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:pr-20 md:text-right' : 'md:items-start md:pl-20 md:text-left'} items-center justify-center text-center mb-12 md:mb-0 relative z-20`}>
                  <div className={`flex items-center gap-3 mb-3 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <span className="text-accentSecondary text-xs tracking-[0.25em] uppercase font-bold">{item.year}</span>
                    <div className="h-[1.5px] w-10 bg-accentSecondary/40 hidden md:block"></div>
                  </div>
                  <h3 className="text-4xl md:text-5xl text-textMain font-serif leading-tight mb-3">{item.title}</h3>
                  <span className="text-textMain/50 tracking-[0.2em] text-xs md:text-sm uppercase max-w-[260px] leading-relaxed font-light">{item.subtitle}</span>
                </div>

                {/* Photo Stack */}
                <div className={`w-full md:w-1/2 relative flex justify-center ${isEven ? 'md:justify-start md:pl-20' : 'md:justify-end md:pr-20'} h-[320px] md:h-[400px]`}>
                  {item.images.length > 0 ? (
                    <div
                      className="relative w-full max-w-[260px] md:max-w-[300px] h-full cursor-pointer group flex items-center justify-center"
                      onClick={() => setLightboxState({ isOpen: true, images: item.images.map(assetPath), currentIndex: 0 })}
                    >
                      {/* Gallery hover badge */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="bg-textMain/85 backdrop-blur-md text-bgPrimary text-[10px] font-bold tracking-[0.2em] px-5 py-2.5 rounded-full uppercase shadow-2xl">
                          {item.images.length} Photos
                        </span>
                      </div>

                      {/* Stacked polaroids with hover spread animation */}
                      <div className="relative w-full aspect-[4/5]">
                        {item.images.slice(0, Math.min(3, item.images.length)).map((img, i) => {
                          // On hover: cards spread apart and straighten slightly

                          return (
                            <div
                              key={i}
                              className="absolute w-full aspect-[4/5] p-2.5 pb-10 bg-white shadow-xl border border-black/[0.04] transition-all duration-700 ease-out group-hover:shadow-2xl"
                              style={{
                                zIndex: 10 - i,
                                top: `${i * 12}px`,
                                left: `${isEven ? i * 16 : -(i * 16)}px`,
                                rotate: `${rotations[i % 3]}deg`,
                              }}
                            >
                              <img
                                src={assetPath(img)}
                                alt={`${item.title} photo ${i + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover sepia-[.08] group-hover:sepia-0 group-hover:scale-[1.02] transition-all duration-700"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full max-w-[260px] md:max-w-[300px] aspect-[4/5] flex flex-col items-center justify-center p-3 pb-10 bg-white shadow-lg border border-black/[0.04] rotate-[2deg]">
                      <div className="w-full h-full border border-dashed border-accentSecondary/30 flex flex-col items-center justify-center">
                        <span className="text-accentSecondary text-5xl font-serif block mb-3">25</span>
                        <span className="text-accentSecondary/60 font-sans tracking-[0.2em] uppercase text-[10px] text-center px-4">Saalgirah ke intazaar mein...</span>
                      </div>
                    </div>
                  )}
                </div>

              </motion.div>
            );
          })}
        </div>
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
