import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ShopArrowRightIcon,
  ShopCartIcon,
} from '../../assets/icons/icons';
import {
  buttonClick,
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { promoBannerData } from '../../mockData/promoBannerMockData';

const PromoBannerSection = () => {
  const cartIconRef = useRef(null);
  const arrowIconRef = useRef(null);

  const handleCtaEnter = () => {
    cartIconRef.current?.startAnimation();
    arrowIconRef.current?.startAnimation();
  };

  const handleCtaLeave = () => {
    cartIconRef.current?.stopAnimation();
    arrowIconRef.current?.stopAnimation();
  };

  return (
    <section
      id="promo-banner"
      className="w-full bg-white px-4 py-10 min-[375px]:px-5 sm:px-6 sm:py-12 md:px-8 md:py-16 lg:px-10 lg:py-20 xl:px-12"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="relative flex min-h-[340px] w-full items-center overflow-hidden rounded-[26px] bg-[#FDF1F4] shadow-[0_14px_38px_rgba(189,45,92,0.08)] sm:min-h-[360px] sm:rounded-[32px] md:min-h-[380px] lg:min-h-[410px] lg:rounded-[36px] xl:min-h-[440px]">
          <img
            src={promoBannerData.image}
            alt={promoBannerData.imageAlt}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[22%_center] select-none md:object-[20%_center] lg:object-center"
          />

          {/* Readability overlay on small & tablet screens only; disabled on large screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#FDF1F4]/85 backdrop-blur-[2px] md:bg-transparent md:bg-gradient-to-l md:from-[#FDF1F4]/95 md:via-[#FDF1F4]/86 md:to-[#FDF1F4]/25 md:backdrop-blur-none lg:hidden"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="relative z-10 flex w-full flex-col items-center px-5 py-10 text-center min-[375px]:px-6 sm:px-10 sm:py-12 md:ml-auto md:w-[56%] md:px-8 lg:w-[52%] lg:px-12"
          >
            <motion.span
              variants={staggerItem}
              className="text-[11.5px] font-semibold tracking-[0.26em] text-[#BD2D5C] uppercase sm:text-[13px]"
            >
              {promoBannerData.eyebrow}
            </motion.span>

            <motion.h2
              variants={staggerItem}
              className="mt-2.5 font-serif text-[26px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[30px] sm:text-[34px] md:text-[36px] lg:text-[42px] xl:text-[46px]"
            >
              <span className="block text-[#191820]">
                {promoBannerData.headingLineOne}
              </span>
              <span className="mt-0.5 block">
                <span className="text-[#191820]">
                  {promoBannerData.headingLineTwoStart}{' '}
                </span>
                <span className="text-[#BD2D5C]">
                  {promoBannerData.headingLineTwoAccent}
                </span>
              </span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-[#3B363E] sm:text-[14.5px] lg:text-[15.5px]"
            >
              {promoBannerData.subtitle}
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mt-6 w-full min-[420px]:w-auto sm:mt-7"
            >
              <motion.div
                {...buttonClick}
                onMouseEnter={handleCtaEnter}
                onMouseLeave={handleCtaLeave}
                className="w-full min-[420px]:inline-block min-[420px]:w-auto"
              >
                <Link
                  to={promoBannerData.cta.to}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#BD2D5C] px-8 py-3.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_rgba(189,45,92,0.28)] transition-colors hover:bg-[#A6244E] min-[420px]:w-auto sm:text-[15px]"
                >
                  <ShopCartIcon ref={cartIconRef} size={18} />
                  <span>{promoBannerData.cta.label}</span>
                  <ShopArrowRightIcon ref={arrowIconRef} size={17} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PromoBannerSection;
