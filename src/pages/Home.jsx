import { motion } from 'motion/react';
import { fadeIn } from '../animations/animation';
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
    </motion.main>
  );
};

export default Home;
