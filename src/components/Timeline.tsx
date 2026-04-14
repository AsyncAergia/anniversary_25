import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "./Lightbox";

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
    <section className="py-24 md:py-48 bg-white relative overflow-hidden">
      
      {/* Central Spine guaranteed by absolute inline styling across the whole section wrapper */}
      <div 
        style={{ width: "4px", backgroundColor: "#C5A059", left: "50%", transform: "translateX(-50%)" }} 
        className="hidden md:block absolute top-[15%] bottom-[5%] z-0"
      ></div>

      {/* Mobile spine left-aligned */}
      <div 
        style={{ width: "4px", backgroundColor: "#C5A059", left: "36px", transform: "translateX(-50%)" }} 
        className="block md:hidden absolute top-[10%] bottom-[5%] z-0"
      ></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-32 md:mb-48 relative bg-white p-8">
          <h2 className="text-5xl md:text-8xl font-serif text-accentPrimary mb-8">Yatra</h2>
          <p className="text-textMain/60 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
            Jeevan ke kuch khas panno se, jahan waqt ne sabse sundar tasveerein kheechi. Sabhi tasveerein dekhne ke liye click karein.
          </p>
        </div>

        <div className="flex flex-col gap-48 md:gap-56 xl:gap-72 relative">
          {milestones.map((item, index) => {
            const isEven = index % 2 === 0;
            const rotations = [-4, 3, -2];
            
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center relative w-full`}
              >
                
                {/* Center Node mathematically pinned to exact center space */}
                <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none z-20">
                  <div style={{ width: "12px", height: "12px", backgroundColor: "#C5A059", border: "3px solid white" }} className="rounded-full shadow-md"></div>
                </div>

                {/* Mobile version of center node */}
                <div className="flex md:hidden absolute left-[36px] top-10 items-center justify-center pointer-events-none z-20 transform -translate-x-1/2">
                   <div style={{ width: "12px", height: "12px", backgroundColor: "#C5A059", border: "3px solid white" }} className="rounded-full shadow-md"></div>
                </div>

                {/* Text Block */}
                <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:pr-24 md:text-right' : 'md:items-start md:pl-24 md:text-left'} items-center justify-center text-center mb-24 md:mb-0 relative z-20`}>
                  
                  {/* Fixed flex line pointing towards spine mapping */}
                  <div className={`flex items-center gap-4 mb-4 opacity-80 justify-center w-full ${isEven ? 'md:justify-end md:flex-row' : 'md:justify-start md:flex-row-reverse'}`}>
                    <span className="text-accentSecondary text-sm tracking-[0.2em] uppercase font-bold">{item.year}</span>
                    <div className="h-[2px] w-12 bg-accentSecondary/50 md:block hidden"></div>
                  </div>

                  <h3 className="text-5xl md:text-6xl text-textMain font-serif leading-tight mb-6 bg-white/50 px-4 md:px-0 py-2 inline-block shadow-sm md:shadow-none">{item.title}</h3>
                  <span className="text-textMain/70 tracking-[0.2em] text-sm md:text-base uppercase max-w-[280px] leading-relaxed font-light">{item.subtitle}</span>
                </div>

                {/* Overlapping Scattered Images Cluster */}
                <div className={`w-full md:w-1/2 relative flex justify-center ${isEven ? 'md:justify-start md:pl-20' : 'md:justify-end md:pr-20'} h-[350px] md:h-[450px]`}>
                  {item.images.length > 0 ? (
                    <div 
                      className="relative w-full max-w-[280px] md:max-w-[340px] h-full cursor-pointer group flex items-center justify-center"
                      onClick={() => setLightboxState({ isOpen: true, images: item.images, currentIndex: 0 })}
                    >
                      {/* View Gallery Badge */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="bg-textMain/90 backdrop-blur-md text-bgPrimary text-xs font-bold tracking-widest px-6 py-3 rounded-full uppercase shadow-2xl hover:scale-105 transition-transform">
                          Open Gallery ({item.images.length})
                        </span>
                      </div>
                      
                      {/* Stacked Real Images properly aligned to center of this box */}
                      <div className="relative w-full aspect-[4/5]">
                        {item.images.slice(0, 3).map((img, i) => (
                          <div 
                            key={i} 
                            className="absolute w-full aspect-[4/5] p-3 pb-12 bg-white shadow-2xl border border-black/5 transition-transform duration-700 ease-out group-hover:scale-105"
                            style={{
                              zIndex: 10 - i,
                              top: `${i * 15}px`,
                              left: `${isEven ? i * 20 : -(i * 20)}px`,
                              rotate: `${rotations[i % 3]}deg`
                            }}
                          >
                            <img 
                              src={img} 
                              alt={`${item.title} photo ${i}`} 
                              loading="lazy"
                              className="w-full h-full object-cover sepia-[.1]" 
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // 25th Anniversary Placeholder
                    <div className="relative w-full max-w-[280px] md:max-w-[340px] aspect-[4/5] flex flex-col items-center justify-center border border-accentSecondary/50 bg-bgPrimary rotate-[2deg] shadow-lg p-4">
                      <div className="w-full h-full border border-dashed border-accentSecondary/40 flex flex-col items-center justify-center bg-white/50">
                        <span className="text-accentSecondary text-6xl font-serif block mb-4">25</span>
                        <span className="text-accentSecondary/80 font-sans tracking-widest uppercase text-xs text-center px-4">Saalgirah ke intazaar mein...</span>
                      </div>
                    </div>
                  )}
                </div>

              </motion.div>
            )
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
