import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "./Lightbox";

const tripGallery = [
  { 
    id: 'thai-1', 
    title: 'Thailand', 
    subtitle: 'Nayi Dishayein',
    displayImg: '/pics/trips/thailand2019/thailand2019-2.jpeg',
    sizeClass: 'col-span-12 md:col-span-8 row-span-2 aspect-[4/3] md:aspect-auto',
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
    sizeClass: 'col-span-12 md:col-span-4 row-span-1 aspect-square',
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
    sizeClass: 'col-span-12 md:col-span-4 row-span-1 aspect-square md:aspect-[4/5]',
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
    sizeClass: 'col-span-12 md:col-span-8 row-span-1 aspect-[16/9]',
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

export default function Trips() {
  const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [] as string[], currentIndex: 0 });

  return (
    <section className="py-24 md:py-32 bg-bgSecondary">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 px-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-accentPrimary/80"></div>
              <span className="text-accentPrimary text-sm font-bold tracking-widest uppercase">Yadon Ki Nagari</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-textMain leading-tight">Anubhav</h2>
          </div>
          <p className="text-textMain/70 text-lg mt-8 md:mt-0 md:max-w-xs font-light">
             Sabhi anubhav dekhne ke liye tasveeron par click karein.
          </p>
        </div>

        {/* Dynamic Masonry-like Staggered Box Grid */}
        <div className="grid grid-cols-12 auto-rows-[minmax(250px,auto)] md:auto-rows-[350px] gap-4 md:gap-6">
          {tripGallery.map((trip, idx) => (
            <motion.div 
              key={trip.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
              className={`group relative overflow-hidden rounded-md bg-textMain shadow-md cursor-pointer ${trip.sizeClass}`}
              onClick={() => {
                const imgIndex = trip.images.indexOf(trip.displayImg);
                setLightboxState({ isOpen: true, images: trip.images, currentIndex: imgIndex > -1 ? imgIndex : 0 });
              }}
            >
              <img 
                src={trip.displayImg} 
                alt={trip.title} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 opacity-90 group-hover:opacity-50"
              />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-black via-black/40 to-transparent">
                <span className="text-white/90 font-sans text-xs md:text-sm tracking-[0.2em] uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  {trip.subtitle} ({trip.images.length})
                </span>
                <h3 className="text-3xl md:text-4xl text-bgPrimary font-serif transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75">{trip.title}</h3>
              </div>
            </motion.div>
          ))}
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
