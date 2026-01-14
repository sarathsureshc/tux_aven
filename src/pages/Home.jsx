import HeroSection from '../components/home/HeroSection';
import BrandStatement from '../components/home/BrandStatement';
import WhatWeOffer from '../components/home/WhatWeOffer';
import CollectionsPreview from '../components/home/CollectionsPreview';
import TrustPoints from '../components/home/TrustPoints';
import SocialProof from '../components/home/SocialProof';
import FinalCTA from '../components/home/FinalCTA';

const Home = () => {
  return (
    <div className="pt-20">
      <HeroSection />
      <BrandStatement />
      <WhatWeOffer />
      <CollectionsPreview />
      <TrustPoints />
      <SocialProof />
      <FinalCTA />
    </div>
  );
};

export default Home;
