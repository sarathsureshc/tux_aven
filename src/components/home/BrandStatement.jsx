import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const BrandStatement = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="py-24 md:py-32 bg-primary-black">
      <div className="max-w-5xl mx-auto px-4">
        {/* Section Label */}
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-gold-accent text-sm font-inter tracking-widest uppercase text-center mb-6"
        >
          Why TUXAVEN
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-playfair text-3xl md:text-5xl text-soft-white leading-relaxed text-center mb-8"
        >
          More Than a Suit.
          <br />
          <span className="text-gold-accent">A Complete Wedding Experience.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-grey text-lg md:text-xl text-center max-w-3xl mx-auto leading-relaxed"
        >
          From your first fitting to your wedding day, we handle every detail. Premium fabrics, precision tailoring, and stress-free service—because you deserve to feel confident, not rushed.
        </motion.p>
      </div>
    </section>
  );
};

export default BrandStatement;
