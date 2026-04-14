import { motion } from "framer-motion";

const trips = [
  { id: 'thai', title: 'Thailand 2019', img: '/pics/trips/thailand2019/thailand2019-1.jpeg' },
  { id: 'nashik', title: 'Nashik 2022', img: '/pics/trips/nashik2022/nashik2022-1.jpeg' },
  { id: 'lon', title: 'Lonavla 2024', img: '/pics/trips/lonavla2024/lonavala2024-family-1.jpeg' },
];

export default function Trips() {
  return (
    <section className="py-24 bg-bgSecondary">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl text-accentPrimary mb-4">Anubhav</h2>
          <p className="text-textMain/70 text-lg">Yadon ke nagar, jahan humara ashiyana tha.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trips.map((trip, idx) => (
            <motion.div 
              key={trip.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeInOut", delay: idx * 0.1 }}
              className="group relative overflow-hidden"
            >
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={trip.img} 
                  alt={trip.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[20%] sepia-[10%]"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl text-textMain uppercase tracking-widest">{trip.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="hairline-divider mt-32"></div>
    </section>
  );
}
