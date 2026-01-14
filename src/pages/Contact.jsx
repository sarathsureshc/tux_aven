import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hi! I would like to book a styling consultation.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nOccasion Date: ${formData.occasion}`
    );
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+919876543210';
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary-black">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-5xl md:text-7xl text-soft-white mb-6">
            Book Your Consultation
          </h1>
          <p className="text-muted-grey text-xl">
            Let's create something extraordinary together
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-muted-grey/5 p-8 md:p-12"
        >
          <form className="space-y-8">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-soft-white font-inter mb-3 text-lg">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-primary-black border border-muted-grey/30 text-soft-white focus:border-gold-accent focus:outline-none transition-colors text-lg"
                placeholder="Enter your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-soft-white font-inter mb-3 text-lg">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-primary-black border border-muted-grey/30 text-soft-white focus:border-gold-accent focus:outline-none transition-colors text-lg"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Occasion Date */}
            <div>
              <label htmlFor="occasion" className="block text-soft-white font-inter mb-3 text-lg">
                Occasion Date *
              </label>
              <input
                type="date"
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-primary-black border border-muted-grey/30 text-soft-white focus:border-gold-accent focus:outline-none transition-colors text-lg"
              />
            </div>

            {/* CTA Buttons */}
            <div className="pt-8 space-y-4">
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full btn-primary flex items-center justify-center gap-3 text-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Continue on WhatsApp
              </button>
              
              <div className="text-center text-muted-grey">or</div>
              
              <button
                type="button"
                onClick={handleCallClick}
                className="w-full btn-secondary flex items-center justify-center gap-3 text-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Now
              </button>
            </div>
          </form>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-grey text-lg mb-4">
            Prefer to visit us in person?
          </p>
          <p className="text-soft-white text-xl font-playfair">
            Calicut & Kottakkal showrooms open Mon-Sat, 10 AM - 8 PM
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
