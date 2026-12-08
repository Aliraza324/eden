import { motion } from 'motion/react';
import {
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { reviewsData } from '../../mockData/reviewsMockData';
import ReviewCarousel from './reviews/ReviewCarousel';
import ReviewSummaryCard from './reviews/ReviewSummaryCard';

const ReviewsSection = () => {
  return (
    <section
      id="reviews"
      className="relative w-full overflow-hidden bg-[#FDF3F6] px-4 py-14 min-[375px]:px-5 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 lg:py-22 xl:px-12 xl:py-24"
    >
      <img
        src={reviewsData.backgroundImage}
        alt={reviewsData.backgroundAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative z-10 mx-auto max-w-[1320px]"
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
              {reviewsData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#DFB4C3] sm:w-12"
            />
          </div>

          <h2 className="mt-2.5 font-serif text-[28px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="text-[#191820]">
              {reviewsData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">{reviewsData.headingAccent}</span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#4A444D] sm:text-[15px] md:text-[16px]">
            {reviewsData.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 flex flex-col gap-6 sm:mt-11 lg:flex-row lg:items-stretch lg:gap-7">
          <ReviewSummaryCard summary={reviewsData.summary} />
          <ReviewCarousel reviews={reviewsData.reviews} />
        </div>
      </motion.div>
    </section>
  );
};

export default ReviewsSection;
