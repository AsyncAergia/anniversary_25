import { motion } from "framer-motion";

const milestones = [
  { 
    id: 'sagai', 
    title: 'Sagai', 
    subtitle: 'Shuruaat Ke Pal', 
    year: '2001',
    images: [
      { src: '/pics/engagement/engagement-1.jpeg', className: "w-full aspect-[3/4] object-cover rotate-[-2deg]" },
      { src: '/pics/engagement/engagement-2.jpeg', className: "absolute -bottom-8 -right-8 w-2/3 aspect-square object-cover rotate-[4deg] shadow-2xl border-4 border-bgPrimary" }
    ]
  },
  { 
    id: 'haldi', 
    title: 'Haldi', 
    subtitle: 'Rang Aur Umang', 
    year: '2001',
    images: [
      { src: '/pics/haldi/haldi-bride.jpeg', className: "w-full aspect-square object-cover rotate-[1deg]" },
      { src: '/pics/haldi/haldi-groom.jpeg', className: "absolute -left-12 top-10 w-3/4 aspect-[4/5] object-cover -rotate-[3deg] shadow-2xl border-4 border-bgPrimary" }
    ]
  },
  { 
    id: 'sangeet', 
    title: 'Sangeet', 
    subtitle: 'Suro Ki Dhara', 
    year: '2001',
    images: [
      { src: '/pics/sangeet/sangeet-bride&groom.jpeg', className: "w-full aspect-[4/3] object-cover -rotate-[1deg]" }
    ]
  },
  { 
    id: 'vivah', 
    title: 'Vivah', 
    subtitle: 'Saat Phero Ka Bandhan', 
    year: '2001',
    images: [
      { src: '/pics/marriage/marriage-1.jpeg', className: "w-full aspect-[4/5] object-cover rotate-[2deg]" },
      { src: '/pics/marriage/marriage-8.jpeg', className: "absolute -bottom-10 -left-6 w-3/4 aspect-square object-cover -rotate-[4deg] shadow-2xl border-[6px] border-bgPrimary" }
    ]
  },
  { 
    id: 'madhumas', 
    title: 'Madhumas', 
    subtitle: 'Pyar Ka Safar',
    year: '2001',
    images: [
      { src: '/pics/honeymoon/honeymoon-1.jpeg', className: "w-full aspect-square object-cover -rotate-[2deg]" },
      { src: '/pics/honeymoon/marriage-night-1.jpeg', className: "absolute -right-8 -top-8 w-3/4 aspect-square object-cover rotate-[3deg] shadow-2xl border-4 border-bgPrimary" }
    ]
  },
  { 
    id: 'anniversary', 
    title: 'Pachisvi Saalgirah', 
    subtitle: 'Pyar Ki Parchayi', 
    year: '2026',
    images: [
      { src: '/pics/anniversary/anniversary2019-2.jpeg', className: "w-full aspect-[4/5] object-cover rotate-[1deg]" },
      { src: '/pics/anniversary/anniversary2019-3.jpeg', className: "absolute -bottom-12 right-0 w-2/3 aspect-square object-cover -rotate-[2deg] shadow-2xl border-4 border-bgPrimary" }
    ]
  }
];

export default function Timeline() {
  return (
    <section className="py-24 md:py-48 bg-bgPrimary relative z-10">
      <div className="container mx-auto px-6 max-w-6xl relative">
        <div className="text-center mb-32 md:mb-48">
          <h2 className="text-5xl md:text-7xl font-serif text-accentPrimary mb-8">Yatra</h2>
          <p className="text-textMain/60 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
            Jeevan ke kuch khas panno se, jahan waqt ne sabse sundar tasveerein kheechi.
          </p>
        </div>

        {/* Central Golden Spine with high opacity so it is visible! */}
        <div className="absolute left-[36px] md:left-1/2 top-48 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accentSecondary to-transparent md:-translate-x-1/2 opacity-70 z-0"></div>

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
                <div className={`w-full pl-16 md:pl-0 md:w-1/2 flex flex-col ${isEven ? 'md:items-end md:pr-16 md:text-right' : 'md:items-start md:pl-16 md:text-left'} items-start justify-center`}>
                  <div className="flex items-baseline gap-4 mb-2 opacity-80">
                    <span className="text-accentSecondary text-sm tracking-[0.2em] uppercase font-bold">{item.year}</span>
                    <div className="h-px w-8 bg-accentSecondary/50"></div>
                  </div>
                  <h3 className="text-4xl md:text-5xl lg:text-6xl text-textMain font-serif leading-tight mb-4">{item.title}</h3>
                  <span className="text-textMain/70 tracking-[0.15em] text-sm md:text-base uppercase max-w-[280px] leading-relaxed">{item.subtitle}</span>
                </div>

                {/* Center Node on Spine */}
                <div className="absolute left-[36px] md:left-1/2 top-10 md:top-1/2 -translate-y-1/2 -translate-x-[5px] md:-translate-x-1/2 w-4 h-4 rounded-full bg-bgPrimary border-[3px] border-accentPrimary shadow-md z-20"></div>

                {/* Images Cluster */}
                <div className={`w-full mt-10 md:mt-0 md:w-1/2 p-6 md:p-12 relative flex justify-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                  <div className="relative w-full max-w-[320px] md:max-w-[400px]">
                    {item.images.map((img, i) => (
                      <div key={i} className={i === 0 ? "relative" : img.className.split("w-w")[0]}>
                        <img 
                          src={img.src} 
                          alt={`${item.title} image`} 
                          loading="lazy"
                          className={`${i === 0 ? img.className : img.className} sepia-[.15] border-8 border-bgPrimary shadow-xl hover:z-30 transition-transform duration-700 hover:scale-[1.02] bg-white`} 
                        />
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )
          })}
        </div>
      </div>
      
      <div className="flex justify-center mt-48">
        <div className="w-px h-32 bg-gradient-to-b from-accentSecondary/40 to-transparent"></div>
      </div>
    </section>
  );
}
