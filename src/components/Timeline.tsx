import { motion } from "framer-motion";

const milestones = [
  { id: 'sagai', title: 'Sagai', subtitle: 'Shuruaat ke pal', img: '/pics/engagement/engagement-1.jpeg' },
  { id: 'haldi', title: 'Haldi', subtitle: 'Rang aur umang', img: '/pics/haldi/haldi-bride.jpeg' },
  { id: 'sangeet', title: 'Sangeet', subtitle: 'Suro ki dhara', img: '/pics/sangeet/sangeet-bride&groom.jpeg' },
  { id: 'vivah', title: 'Vivah', subtitle: 'Saat phero ka bandhan', img: '/pics/marriage/marriage-1.jpeg' },
  { id: 'madhumas', title: 'Madhumas', subtitle: 'Nayi yatra', img: '/pics/honeymoon/honeymoon-1.jpeg' },
  { id: 'anniversary', title: '25vi Saalgirah', subtitle: 'Pyar ki parchayi', img: '/pics/anniversary/anniversary2019-2.jpeg' }
];

export default function Timeline() {
  return (
    <section className="py-24 md:py-40 bg-bgPrimary relative">
      <div className="container mx-auto px-6 max-w-4xl relative">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl text-accentPrimary mb-4">Yatra</h2>
          <p className="text-textMain/70 text-lg">Pachchees saalo ka lamba safar.</p>
        </div>

        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-48 bottom-0 w-[1px] bg-accentSecondary/30 md:-translate-x-1/2 hidden md:block"></div>

        <div className="flex flex-col gap-24 md:gap-32">
          {milestones.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}
              >
                <div className={`w-full md:w-1/2 flex flex-col ${isEven ? 'md:text-right md:items-end' : 'md:text-left md:items-start'} items-start`}>
                  <h3 className="text-3xl text-textMain">{item.title}</h3>
                  <span className="text-accentSecondary mt-2 tracking-wide text-sm uppercase">{item.subtitle}</span>
                </div>

                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/5] overflow-hidden rounded-sm relative max-w-sm mx-auto md:mx-0">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover sepia-[.15]" 
                    />
                  </div>
                  {/* Marker */}
                  <div className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accentPrimary z-10 hidden md:block ${isEven ? '-left-[calc(2rem+1px)] xl:-left-[calc(4rem+1.5px)]' : '-right-[calc(2rem-2px)] xl:-right-[calc(4rem-2.5px)]'}`}
                       style={{ [isEven ? 'left' : 'right']: 'auto' }}>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
      <div className="hairline-divider mt-32"></div>
    </section>
  );
}
