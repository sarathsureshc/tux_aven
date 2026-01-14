import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const CollectionsPreview = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const collections = [
    { image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&h=800&fit=crop&q=80&sat=-100' },
    { image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop&q=80&sat=-100' },
    { image: 'https://images.unsplash.com/photo-1619488585224-85b51beff1b6?w=600&h=800&fit=crop&q=80&sat=-100' },
    { image: 'https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=600&h=800&fit=crop&q=80&sat=-100' },
    { image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop&q=80&sat=-100' },
    { image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&q=80&sat=-100' },
  ];

  return (
    <section className="py-24 bg-muted-grey/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-6xl text-soft-white text-center mb-16">
          Our Collections
        </h2>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {collections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <img
                src={item.image}
                alt={`Collection ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary-black/20 group-hover:bg-primary-black/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/collections">
            <Button variant="primary">View Full Collection →</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CollectionsPreview;
