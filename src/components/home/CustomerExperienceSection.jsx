import { motion } from 'motion/react';
import {
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { customerExperienceData } from '../../mockData/customerExperienceMockData';
import ShoppingStepCard from './experience/ShoppingStepCard';
import TrustMetricsBar from './experience/TrustMetricsBar';

const CustomerExperienceSection = () => {
  return (
    <section
      id="customer-experience"
      className="w-full bg-white px-4 py-14 min-[375px]:px-5 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 lg:py-22 xl:px-12 xl:py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="mx-auto max-w-[1320px]"
      >
        <motion.div
          variants={staggerItem}
          className="mx-auto max-w-[680px] text-center"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#DFB4C3] sm:w-12"
            />
            <span className="text-[11.5px] font-semibold tracking-[0.22em] text-[#BD2D5C] uppercase sm:text-[13px]">
              {customerExperienceData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#DFB4C3] sm:w-12"
            />
          </div>

          <h2 className="mt-2.5 font-serif text-[28px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="text-[#191820]">
              {customerExperienceData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">
              {customerExperienceData.headingAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#4A444D] sm:text-[15px] md:text-[16px]">
            {customerExperienceData.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:mt-11 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-5">
          {customerExperienceData.steps.map((step, index) => (
            <ShoppingStepCard
              key={step.id}
              step={step}
              className={
                index === customerExperienceData.steps.length - 1
                  ? 'min-[480px]:col-span-2 min-[480px]:mx-auto min-[480px]:w-full min-[480px]:max-w-[280px] md:col-span-1 md:max-w-none'
                  : ''
              }
            />
          ))}
        </div>

        <TrustMetricsBar metrics={customerExperienceData.trustMetrics} />
      </motion.div>
    </section>
  );
};

export default CustomerExperienceSection;
