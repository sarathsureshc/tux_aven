import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Collections = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const categories = ['All', 'Tuxedos', 'Wedding Suits', 'Indo-Western', 'Rentals'];

  const collections = [
    { image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Tuxedos', title: 'Classic Black Tuxedo' },
    { image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Wedding Suits', title: 'Premium Tailored Suit' },
    { image: 'https://images.unsplash.com/photo-1619488585224-85b51beff1b6?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Tuxedos', title: 'Midnight Blue Tuxedo' },
    { image: 'https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Indo-Western', title: 'Fusion Elegance' },
    { image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Wedding Suits', title: 'Charcoal Grey Suit' },
    { image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Rentals', title: 'Premium Rental Collection' },
    { image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Tuxedos', title: 'Slim Fit Tuxedo' },
    { image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&q=80&sat=-100', category: 'Wedding Suits', title: 'Navy Blue Elegance' },
  ];

  const filteredCollections = activeCategory === 'All' 
    ? collections 
    : collections.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-playfair text-5xl md:text-7xl text-soft-white text-center mb-8">
          Our Collections
        </h1>
        <p className="text-muted-grey text-center text-xl mb-16 max-w-2xl mx-auto">
          Discover premium suits crafted for your special occasions
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 font-inter tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold-accent text-primary-black'
                  : 'bg-transparent border border-muted-grey text-soft-white hover:border-gold-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Collections Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCollections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden bg-muted-grey/5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <h3 className="text-soft-white font-playfair text-2xl mb-3">
                  {item.title}
                </h3>
                <button className="btn-primary w-fit">Enquire</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;
