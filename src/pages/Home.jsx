import { motion } from 'motion/react';
import { fadeIn } from '../animations/animation';
import { homeMeta } from '../mockData/homeMockData';

const Home = () => {
  return (
    <motion.main
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="flex min-h-screen flex-col items-center justify-center p-6 text-center"
    >
      {/* Home child components from src/components/home/ will be composed here */}
      <h1 className="text-3xl font-semibold tracking-tight">{homeMeta.title}</h1>
      <p className="mt-2 text-sm text-neutral-600">{homeMeta.subtitle}</p>
    </motion.main>
  );
};

export default Home;
