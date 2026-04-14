import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Lightbox from "./Lightbox";

const tripGallery = [
  { 
    id: 'thai-1', 
    title: 'Thailand', 
    subtitle: 'Nayi Dishayein',
    displayImg: '/pics/trips/thailand2019/thailand2019-2.jpeg',
    images: [
      '/pics/trips/thailand2019/thailand2019-1.jpeg',
      '/pics/trips/thailand2019/thailand2019-2.jpeg',
      '/pics/trips/thailand2019/thailand2019-3.jpeg',
      '/pics/trips/thailand2019/thailand2019-4.jpeg',
      '/pics/trips/thailand2019/thailand2019-5.jpeg',
      '/pics/trips/thailand2019/thailand2019-6.jpeg',
      '/pics/trips/thailand2019/thailand2019-7.jpeg',
    ]
  },
  { 
    id: 'lon-1', 
    title: 'Lonavla', 
    subtitle: 'Pal Do Pal Ka Saath',
    displayImg: '/pics/trips/lonavla2024/lonavala2024-family-1.jpeg',
    images: [
      '/pics/trips/lonavla2024/lonavala2024-bride&groom-1.jpeg',
      '/pics/trips/lonavla2024/lonavala2024-bride&groom-2.jpeg',
      '/pics/trips/lonavla2024/lonavala2024-bride&groom-3.jpeg',
      '/pics/trips/lonavla2024/lonavala2024-family-1.jpeg',
      '/pics/trips/lonavla2024/lonavala2024-family-2.jpeg',
      '/pics/trips/lonavla2024/lonavala2024-family-3.jpeg',
    ]
  },
  { 
    id: 'nashik-1', 
    title: 'Nashik', 
    subtitle: 'Shanti Ka Abhas',
    displayImg: '/pics/trips/nashik2022/nashik2022-1.jpeg',
    images: [
      '/pics/trips/nashik2022/nashik2022-1.jpeg',
      '/pics/trips/nashik2022/nashik2022-2.jpeg'
    ]
  },
  { 
    id: 'thai-2', 
    title: 'Samudra Khitij', 
    subtitle: 'Waqt Ki Lehrein',
    displayImg: '/pics/trips/thailand2019/thailand2019-14.jpeg',
    images: [
      '/pics/trips/thailand2019/thailand2019-8.jpeg',
      '/pics/trips/thailand2019/thailand2019-9.jpeg',
      '/pics/trips/thailand2019/thailand2019-10.jpeg',
      '/pics/trips/thailand2019/thailand2019-11.jpeg',
      '/pics/trips/thailand2019/thailand2019-12.jpeg',
      '/pics/trips/thailand2019/thailand2019-13.jpeg',
      '/pics/trips/thailand2019/thailand2019-14.jpeg',
      '/pics/trips/thailand2019/thailand2019-15.jpeg',
      '/pics/trips/thailand2019/thailand2019-16.jpeg',
    ]
  }
];

// Duplicate the array twice for an infinite loop effect
const carouselItems = [...tripGallery, ...tripGallery, ...tripGallery];

export default function Trips() {
  const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [] as string[], currentIndex: 0 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-bgSecondary overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 px-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-accentPrimary/80"></div>
              <span className="text-accentPrimary text-sm font-bold tracking-widest uppercase">Yadon Ki Nagari</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-textMain leading-tight">Anubhav</h2>
          </div>
          <p className="text-textMain/70 text-lg mt-8 md:mt-0 font-light max-w-sm">
             Har safar ek nayi kahani. Sabhi anubhav dekhne ke liye click karein.
          </p>
        </div>
      </div>

      {/* Infinite Automatic Marquee */}
      <div className="flex w-full overflow-hidden relative">
        <motion.div 
          className="flex gap-6 md:gap-12 w-max px-6"
          animate={{ x: isHovered ? "0%" : "-33.33%" }} // the 3 arrays width total is 100%, we animate across to the 2nd array
          initial={{ x: "0%" }}
          transition={{ 
            ease: "linear", 
            duration: isHovered ? 200 : 40, // dramatically slow down on hover to seem like a pause but not jerky
            repeat: Infinity,
            bounce: 0
          }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {carouselItems.map((trip, idx) => (
            <div 
              key={`${trip.id}-${idx}`}
              className="group relative w-[75vw] max-w-[320px] md:max-w-[400px] aspect-[4/5] overflow-hidden bg-textMain shadow-2xl shrink-0 cursor-pointer"
              onClick={() => {
                const imgIndex = trip.images.indexOf(trip.displayImg);
                setLightboxState({ isOpen: true, images: trip.images, currentIndex: imgIndex > -1 ? imgIndex : 0 });
              }}
            >
              <img 
                src={trip.displayImg} 
                alt={trip.title} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 opacity-80 group-hover:opacity-40"
              />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-black via-black/40 to-transparent">
                <span className="text-white/90 font-sans text-sm tracking-[0.2em] uppercase mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  {trip.subtitle} ({trip.images.length})
                </span>
                <h3 className="text-3xl md:text-4xl text-bgPrimary font-serif transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75">{trip.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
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
