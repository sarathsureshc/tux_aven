import ServiceCard from '../ServiceCard';

const WhatWeOffer = () => {
  const services = [
    {
      title: 'Wedding Suits',
      description: 'Meticulously crafted for your special day',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop&q=80',
    },
    {
      title: 'Suit Rentals',
      description: 'Premium quality without the commitment',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=80',
    },
    {
      title: 'Custom Groom Styling',
      description: 'Personalized consultation for perfection',
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop&q=80',
    },
  ];

  return (
    <section className="py-24 bg-primary-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-4xl md:text-6xl text-soft-white text-center mb-16">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
