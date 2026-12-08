import { motion } from 'motion/react';
import { fadeIn } from '../animations/animation';
import AboutSection from '../components/home/AboutSection';
import BestsellersSection from '../components/home/BestsellersSection';
import CollectionsSection from '../components/home/CollectionsSection';
import CustomerExperienceSection from '../components/home/CustomerExperienceSection';
import FeaturedProductsSection from '../components/home/FeaturedProductsSection';
import HeroSection from '../components/home/HeroSection';
import PromoBannerSection from '../components/home/PromoBannerSection';
import ReviewsSection from '../components/home/ReviewsSection';
import WhyChooseSection from '../components/home/WhyChooseSection';

const Home = () => {
  return (
    <motion.main
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="min-h-screen"
    >
      <HeroSection />
      <CollectionsSection />
      <AboutSection />
      <BestsellersSection />
      <WhyChooseSection />
      <CustomerExperienceSection />
      <ReviewsSection />
      <FeaturedProductsSection />
      <PromoBannerSection />
    </motion.main>
  );
};

export default Home;
