import { motion } from 'motion/react';
import heroBg from '../../assets/images/heroBg.png';
import { heroItem, heroStagger } from '../../animations/animation';
import { heroData } from '../../mockData/heroMockData';
import Navbar from '../common/Navbar';
import HeroActions from './hero/HeroActions';
import HeroFeatures from './hero/HeroFeatures';

const HeroSection = () => {
  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-[#FDF1F4] md:min-h-[660px] lg:min-h-[740px] xl:min-h-[800px]">
      <img
        src={heroBg}
        alt={heroData.imageAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_center] select-none md:object-[70%_center] lg:object-center"
      />

      {/* Responsive readability overlay: stronger on 320px-tablet, subtle on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FDF1F4]/88 via-[#FDF1F4]/78 to-[#FDF1F4]/68 md:bg-gradient-to-r md:from-[#FDF1F4]/92 md:via-[#FDF1F4]/72 md:to-[#FDF1F4]/10 lg:from-[#FDF1F4]/35 lg:via-transparent lg:to-transparent"
      />

      <Navbar />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-[1320px] items-center px-4 pt-8 pb-12 min-[375px]:px-5 sm:px-6 sm:pt-10 sm:pb-14 md:min-h-[570px] md:px-8 md:pt-12 md:pb-16 lg:min-h-[640px] lg:px-10 lg:pb-20 xl:min-h-[690px] xl:px-12">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[460px] lg:max-w-[520px] xl:max-w-[560px]"
        >
          <motion.h1
            variants={heroItem}
            className="font-serif text-[33px] leading-[1.08] font-bold tracking-tight min-[375px]:text-[38px] sm:text-[48px] md:text-[52px] lg:text-[58px] xl:text-[64px]"
          >
            <span className="block text-[#191820]">
              {heroData.headlinePrimary}
            </span>
            <span className="mt-1 block text-[#BD2D5C]">
              {heroData.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-4 max-w-[470px] text-[14px] leading-[1.6] text-[#3B363E] min-[375px]:text-[15px] sm:mt-5 sm:text-[16px] lg:text-[17px]"
          >
            {heroData.description}
          </motion.p>

          <HeroFeatures features={heroData.features} />

          <HeroActions
            primaryCta={heroData.primaryCta}
            secondaryCta={heroData.secondaryCta}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
