import { motion } from 'motion/react';
import {
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { whyChooseData } from '../../mockData/whyChooseMockData';
import WhyChooseCard from './whyChoose/WhyChooseCard';

const WhyChooseSection = () => {
  return (
    <section
      id="why-choose"
      className="relative flex w-full items-center overflow-hidden bg-[#FDF1F4] py-14 sm:py-16 md:min-h-[600px] md:py-20 lg:min-h-[660px] lg:py-24 xl:min-h-[720px]"
    >
      {/* Horizontally mirrored image (-scale-x-100) so the botanical still-life sits on the right */}
      <img
        src={whyChooseData.image}
        alt={whyChooseData.imageAlt}
        className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-[24%_center] select-none lg:object-center"
      />

      {/* Readability overlay on small & tablet screens only; disabled on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FDF1F4]/85 backdrop-blur-[2px] md:bg-transparent md:bg-gradient-to-r md:from-[#FDF1F4]/95 md:via-[#FDF1F4]/85 md:to-[#FDF1F4]/25 md:backdrop-blur-none lg:hidden"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 min-[375px]:px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="w-full md:max-w-[540px] lg:max-w-[600px] xl:max-w-[650px]"
        >
          <motion.div
            variants={staggerItem}
            className="flex items-center gap-3.5"
          >
            <span
              aria-hidden="true"
              className="h-px w-10 bg-[#DFB4C3] sm:w-12"
            />
            <span className="text-[12px] font-semibold tracking-[0.22em] text-[#BD2D5C] uppercase sm:text-[13px]">
              {whyChooseData.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            variants={staggerItem}
            className="mt-2.5 font-serif text-[28px] leading-[1.12] font-bold tracking-tight uppercase min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px] xl:text-[50px]"
          >
            <span className="text-[#191820]">
              {whyChooseData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">{whyChooseData.headingAccent}</span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="mt-2.5 text-[14px] leading-[1.6] text-[#3B363E] sm:text-[15.5px] lg:text-[16px]"
          >
            {whyChooseData.subtitle}
          </motion.p>

          <div className="mt-6 grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 sm:mt-8 sm:grid-cols-3 sm:gap-4">
            {whyChooseData.reasons.map((reason) => (
              <WhyChooseCard key={reason.id} reason={reason} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
