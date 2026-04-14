import { motion } from "framer-motion";

const tripGallery = [
  { 
    id: 'thai-1', 
    title: 'Thailand', 
    subtitle: 'Nayi Dishayein',
    img: '/pics/trips/thailand2019/thailand2019-2.jpeg',
    className: "col-span-12 md:col-span-8 row-span-2"
  },
  { 
    id: 'lon-1', 
    title: 'Lonavla', 
    subtitle: 'Pal Do Pal Ka Saath',
    img: '/pics/trips/lonavla2024/lonavala2024-family-1.jpeg',
    className: "col-span-12 md:col-span-4 row-span-1 aspect-square md:aspect-auto"
  },
  { 
    id: 'nashik-1', 
    title: 'Nashik', 
    subtitle: 'Shanti Ka Abhas',
    img: '/pics/trips/nashik2022/nashik2022-1.jpeg',
    className: "col-span-12 md:col-span-4 row-span-1 aspect-square md:aspect-[4/5]"
  },
  { 
    id: 'thai-2', 
    title: 'Samudra Khitij', 
    subtitle: 'Waqt Ki Lehrein',
    img: '/pics/trips/thailand2019/thailand2019-14.jpeg',
    className: "col-span-12 md:col-span-6 row-span-1 aspect-[4/3] md:aspect-auto"
  },
  { 
    id: 'lon-2', 
    title: 'Haritwadi', 
    subtitle: 'Prakriti Ki Gaod',
    img: '/pics/trips/lonavla2024/lonavala2024-bride&groom-3.jpeg',
    className: "col-span-12 md:col-span-6 row-span-1 aspect-[4/3] md:aspect-auto"
  }
];

export default function Trips() {
  return (
    <section className="py-24 md:py-48 bg-bgSecondary">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 px-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-accentPrimary/50"></div>
              <span className="text-accentPrimary text-sm font-bold tracking-widest uppercase">Yadon Ki Nagari</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-textMain leading-tight">Anubhav</h2>
          </div>
          <p className="text-textMain/70 text-lg mt-8 md:mt-0 md:max-w-xs font-light">
            Har safar apne sath kisse laya. Kuch raste teh kiye, kuch banaye.
          </p>
        </div>

        <div className="grid grid-cols-12 auto-rows-[250px] md:auto-rows-[350px] gap-4 md:gap-6">
          {tripGallery.map((trip, idx) => (
            <motion.div 
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
              className={`group relative overflow-hidden rounded-sm bg-textMain ${trip.className}`}
            >
              <img 
                src={trip.img} 
                alt={trip.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-40 sepia-[.15] grayscale-[.1] group-hover:grayscale-0"
              />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                <span className="text-white/80 font-mono text-xs tracking-[0.2em] uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">{trip.subtitle}</span>
                <h3 className="text-3xl md:text-4xl text-bgPrimary font-serif transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75">{trip.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
