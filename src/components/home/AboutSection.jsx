import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShopArrowRightIcon } from '../../assets/icons/icons';
import {
  buttonClick,
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { aboutData } from '../../mockData/aboutMockData';
import AboutPillars from './about/AboutPillars';

const AboutSection = () => {
  const arrowIconRef = useRef(null);

  return (
    <section
      id="about"
      className="relative flex w-full items-center overflow-hidden bg-[#FDF1F4] py-14 sm:py-16 md:min-h-[560px] md:py-20 lg:min-h-[620px] lg:py-24 xl:min-h-[680px]"
    >
      <img
        src={aboutData.image}
        alt={aboutData.imageAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[24%_center] select-none lg:object-center"
      />

      {/* Readability overlay on small & tablet screens only; disabled on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FDF1F4]/85 backdrop-blur-[2px] md:bg-transparent md:bg-gradient-to-l md:from-[#FDF1F4]/95 md:via-[#FDF1F4]/85 md:to-[#FDF1F4]/25 md:backdrop-blur-none lg:hidden"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center px-4 min-[375px]:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="w-full md:ml-auto md:max-w-[430px] lg:max-w-[520px] xl:max-w-[560px]"
        >
          <motion.div
            variants={staggerItem}
            className="flex items-center gap-3.5"
          >
            <span className="text-[12px] font-semibold tracking-[0.22em] text-[#BD2D5C] uppercase sm:text-[13px]">
              {aboutData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-[#DFB4C3] sm:w-12"
            />
          </motion.div>

          <motion.h2
            variants={staggerItem}
            className="mt-3 font-serif text-[30px] leading-[1.12] font-bold tracking-tight min-[375px]:text-[34px] sm:text-[40px] md:text-[42px] lg:text-[46px] xl:text-[50px]"
          >
            <span className="block text-[#191820]">
              {aboutData.headingPrimary}
            </span>
            <span className="mt-0.5 block text-[#BD2D5C]">
              {aboutData.headingAccent}
            </span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="mt-4 text-[14px] leading-[1.65] text-[#3B363E] min-[375px]:text-[15px] sm:mt-5 sm:text-[15.5px] lg:text-[16px]"
          >
            {aboutData.description}
          </motion.p>

          <AboutPillars pillars={aboutData.pillars} />

          <motion.div
            variants={staggerItem}
            className="mt-7 sm:mt-8"
          >
            <motion.div
              {...buttonClick}
              onMouseEnter={() => arrowIconRef.current?.startAnimation()}
              onMouseLeave={() => arrowIconRef.current?.stopAnimation()}
              className="w-full min-[480px]:inline-block min-[480px]:w-auto"
            >
              <Link
                to={aboutData.cta.to}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#BD2D5C] px-7 py-3.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_rgba(189,45,92,0.28)] transition-colors hover:bg-[#A6244E] min-[480px]:w-auto sm:text-[15px]"
              >
                <span>{aboutData.cta.label}</span>
                <ShopArrowRightIcon ref={arrowIconRef} size={17} />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
