import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Locations = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const locations = [
    {
      name: 'Calicut',
      address: 'Premium Wedding Suits',
      description: 'Our flagship showroom featuring the complete TUXAVEN collection',
      phone: '+91 98765 43210',
      email: 'calicut@tuxaven.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0984076877646!2d75.77971!3d11.2588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDE1JzMxLjciTiA3NcKwNDYnNDcuOCJF!5e0!3m2!1sen!2sin!4v1234567890'
    },
    {
      name: 'Kottakkal',
      address: 'Tailored Excellence',
      description: 'Expert consultations and custom tailoring services',
      phone: '+91 98765 43211',
      email: 'kottakkal@tuxaven.com',
      hours: 'Mon-Sat: 10:00 AM - 8:00 PM',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0984076877646!2d75.99!3d10.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDU5JzI0LjAiTiA3NcKwNTknMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890'
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-playfair text-5xl md:text-7xl text-soft-white text-center mb-6">
          Visit Us
        </h1>
        <p className="text-muted-grey text-center text-xl mb-16 max-w-2xl mx-auto">
          Serving grooms across Kerala & beyond
        </p>

        <div ref={ref} className="space-y-16">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-muted-grey/5 overflow-hidden"
            >
              {/* Location Info */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="font-playfair text-4xl md:text-5xl text-soft-white mb-4">
                  {location.name}
                </h2>
                <p className="text-gold-accent text-xl mb-6">{location.address}</p>
                <p className="text-muted-grey text-lg mb-8">
                  {location.description}
                </p>

                <div className="space-y-4 text-soft-white">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${location.phone}`} className="hover:text-gold-accent transition-colors">
                      {location.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href={`mailto:${location.email}`} className="hover:text-gold-accent transition-colors">
                      {location.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gold-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{location.hours}</span>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="h-96 lg:h-auto">
                <iframe
                  src={location.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  className="grayscale"
                  title={`${location.name} Map`}
                ></iframe>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Locations;
