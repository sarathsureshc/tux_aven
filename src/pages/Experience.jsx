import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Experience = () => {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary-black">
      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-32">
        <h1 className="font-playfair text-5xl md:text-7xl text-soft-white mb-6">
          The TUXAVEN Experience
        </h1>
        <p className="text-muted-grey text-xl">
          Where tradition meets modern elegance
        </p>
      </div>

      {/* Philosophy */}
      <motion.section
        ref={ref1}
        initial={{ opacity: 0, y: 50 }}
        animate={inView1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-5xl text-gold-accent mb-8">
            Our Philosophy
          </h2>
          <p className="text-soft-white text-xl leading-relaxed mb-6">
            At TUXAVEN, we believe that a wedding suit is more than fabric and stitching. 
            It's about confidence, presence, and the moment you step into your new chapter.
          </p>
          <p className="text-muted-grey text-lg leading-relaxed">
            Every groom deserves to feel extraordinary. That's why we've dedicated ourselves 
            to creating an experience that's as memorable as the day itself.
          </p>
        </div>
      </motion.section>

      {/* Craftsmanship */}
      <motion.section
        ref={ref2}
        initial={{ opacity: 0, y: 50 }}
        animate={inView2 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24 bg-muted-grey/5"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-5xl text-gold-accent mb-8">
            Craftsmanship
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-playfair text-2xl text-soft-white mb-4">
                Premium Materials
              </h3>
              <p className="text-muted-grey text-lg leading-relaxed">
                We source only the finest fabrics from renowned mills, ensuring 
                quality that you can see and feel.
              </p>
            </div>
            <div>
              <h3 className="font-playfair text-2xl text-soft-white mb-4">
                Expert Tailors
              </h3>
              <p className="text-muted-grey text-lg leading-relaxed">
                Our master tailors bring decades of experience, combining 
                traditional techniques with modern precision.
              </p>
            </div>
            <div>
              <h3 className="font-playfair text-2xl text-soft-white mb-4">
                Attention to Detail
              </h3>
              <p className="text-muted-grey text-lg leading-relaxed">
                From the perfect shoulder slope to the ideal trouser break, 
                we obsess over every measurement.
              </p>
            </div>
            <div>
              <h3 className="font-playfair text-2xl text-soft-white mb-4">
                Timeless Style
              </h3>
              <p className="text-muted-grey text-lg leading-relaxed">
                Classic designs that transcend trends, ensuring your photos 
                look as good in 20 years as they do today.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Client Experience */}
      <motion.section
        ref={ref3}
        initial={{ opacity: 0, y: 50 }}
        animate={inView3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-24"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-playfair text-4xl md:text-5xl text-gold-accent mb-8">
            Your Journey
          </h2>
          <div className="space-y-8">
            {[
              { step: '01', title: 'Consultation', description: 'Share your vision and explore our collections in a relaxed, private setting.' },
              { step: '02', title: 'Selection', description: 'Choose your fabric, style, and details with expert guidance.' },
              { step: '03', title: 'Measurement', description: 'Precise measurements ensure a perfect fit, every time.' },
              { step: '04', title: 'Crafting', description: 'Our tailors bring your suit to life with meticulous care.' },
              { step: '05', title: 'Final Fitting', description: 'Final adjustments to ensure absolute perfection.' },
              { step: '06', title: 'Your Moment', description: 'Step into your wedding day with complete confidence.' },
            ].map((item, index) => (
              <div key={index} className="flex gap-8 items-start">
                <span className="font-playfair text-5xl text-gold-accent/30 flex-shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-playfair text-2xl text-soft-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-grey text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Experience;
