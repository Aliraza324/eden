import { motion } from 'motion/react';
import { fadeIn } from '../animations/animation';
import CollectionsSection from '../components/home/CollectionsSection';
import HeroSection from '../components/home/HeroSection';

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
    </motion.main>
  );
};

export default Home;
