import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary-black">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-24">
        <h1 className="font-playfair text-5xl md:text-7xl text-soft-white mb-6">
          Our Services
        </h1>
        <p className="text-muted-grey text-xl">
          Tailored excellence for your special day
        </p>
      </div>

      {/* Custom Groom Styling */}
      <motion.section
        ref={ref1}
        initial={{ opacity: 0, y: 50 }}
        animate={inView1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24 bg-muted-grey/5"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-6xl text-soft-white mb-12">
            Custom Groom Styling
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Fabric Selection', description: 'Choose from premium imported and domestic fabrics' },
              { title: 'Design Consultation', description: 'Work with our expert stylists for your perfect look' },
              { title: 'Precision Tailoring', description: 'Expertly crafted to your exact measurements' },
              { title: 'Final Fitting', description: 'Ensure perfection before your special day' },
            ].map((step, index) => (
              <div key={index} className="p-6 border-l-2 border-gold-accent">
                <h3 className="font-playfair text-2xl text-soft-white mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-grey text-lg">{step.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center font-playfair text-3xl text-gold-accent mt-16 italic">
            "Every detail matters."
          </p>
        </div>
      </motion.section>

      {/* Suit Rentals */}
      <motion.section
        ref={ref2}
        initial={{ opacity: 0, y: 50 }}
        animate={inView2 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-6xl text-soft-white mb-8">
            Premium Suit Rentals
          </h2>
          <p className="text-muted-grey text-xl mb-8 max-w-3xl">
            Access our curated collection of premium suits without the commitment. 
            Perfect for weddings, special events, or any occasion that demands presence.
          </p>
          <ul className="space-y-4 text-soft-white text-lg">
            <li className="flex items-center gap-3">
              <span className="text-gold-accent">✦</span>
              Professional alterations included
            </li>
            <li className="flex items-center gap-3">
              <span className="text-gold-accent">✦</span>
              Flexible rental periods
            </li>
            <li className="flex items-center gap-3">
              <span className="text-gold-accent">✦</span>
              Complete accessories available
            </li>
          </ul>
        </div>
      </motion.section>

      {/* Wedding Packages */}
      <motion.section
        ref={ref3}
        initial={{ opacity: 0, y: 50 }}
        animate={inView3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24 bg-muted-grey/5"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-6xl text-soft-white mb-8">
            Complete Wedding Packages
          </h2>
          <p className="text-muted-grey text-xl mb-8 max-w-3xl">
            Comprehensive styling for grooms and groomsmen. We handle everything 
            so you can focus on what matters most.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {['Groom Suite', 'Groomsmen Coordination', 'Accessories Package'].map((item, index) => (
              <div key={index} className="p-6 bg-primary-black border border-muted-grey/20">
                <h3 className="font-playfair text-2xl text-gold-accent mb-3">
                  {item}
                </h3>
                <p className="text-muted-grey">
                  Tailored packages designed for your wedding party
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Services;
