import { motion } from "framer-motion";

const tripGallery = [
  { 
    id: 'thai-1', 
    title: 'Thailand', 
    subtitle: 'Nayi Dishayein',
    img: '/pics/trips/thailand2019/thailand2019-2.jpeg',
  },
  { 
    id: 'lon-1', 
    title: 'Lonavla', 
    subtitle: 'Pal Do Pal Ka Saath',
    img: '/pics/trips/lonavla2024/lonavala2024-family-1.jpeg',
  },
  { 
    id: 'nashik-1', 
    title: 'Nashik', 
    subtitle: 'Shanti Ka Abhas',
    img: '/pics/trips/nashik2022/nashik2022-1.jpeg',
  },
  { 
    id: 'thai-2', 
    title: 'Samudra Khitij', 
    subtitle: 'Waqt Ki Lehrein',
    img: '/pics/trips/thailand2019/thailand2019-14.jpeg',
  },
  { 
    id: 'lon-2', 
    title: 'Haritwadi', 
    subtitle: 'Prakriti Ki Gaod',
    img: '/pics/trips/lonavla2024/lonavala2024-bride&groom-3.jpeg',
  }
];

export default function Trips() {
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
            Har safar apne sath kisse laya. Kuch raste teh kiye, kuch banaye.
          </p>
        </div>

        {/* Clean, standard Grid to avoid overlap and severe cropping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tripGallery.map((trip, idx) => (
            <motion.div 
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (idx % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-sm bg-white shadow-md p-4 pb-12"
            >
              <div className="w-full aspect-[4/5] relative overflow-hidden">
                <img 
                  src={trip.img} 
                  alt={trip.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                
                {/* Text reveals smoothly over the image */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                  <span className="text-white/80 font-sans text-xs tracking-[0.2em] uppercase mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700">{trip.subtitle}</span>
                  <h3 className="text-2xl text-bgPrimary font-serif transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700 delay-75">{trip.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
