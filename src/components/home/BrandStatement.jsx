import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const BrandStatement = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="py-32 md:py-48 bg-primary-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="font-playfair text-3xl md:text-5xl text-soft-white leading-relaxed"
        >
          Every groom deserves more than a suit.
          <br />
          <span className="text-gold-accent">He deserves presence.</span>
        </motion.p>
      </div>
    </section>
  );
};

export default BrandStatement;
