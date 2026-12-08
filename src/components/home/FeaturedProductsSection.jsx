import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShopArrowRightIcon } from '../../assets/icons/icons';
import {
  defaultViewport,
  staggerContainer,
  staggerItem,
  subtleButtonClick,
} from '../../animations/animation';
import { featuredProductsData } from '../../mockData/featuredProductsMockData';
import FeaturedProductCard from './featured/FeaturedProductCard';

const FeaturedProductsSection = () => {
  const arrowIconRef = useRef(null);

  return (
    <section
      id="featured-products"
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
              {featuredProductsData.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#DFB4C3] sm:w-12"
            />
          </div>

          <h2 className="mt-2.5 font-serif text-[28px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="text-[#191820]">
              {featuredProductsData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">
              {featuredProductsData.headingAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#4A444D] sm:text-[15px] md:text-[16px]">
            {featuredProductsData.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-11 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 xl:gap-7">
          {featuredProductsData.products.map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>

        <motion.div
          variants={staggerItem}
          className="mt-9 flex justify-center sm:mt-11"
        >
          <motion.div
            {...subtleButtonClick}
            onMouseEnter={() => arrowIconRef.current?.startAnimation()}
            onMouseLeave={() => arrowIconRef.current?.stopAnimation()}
          >
            <Link
              to={featuredProductsData.viewAllCta.to}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D98BA4] bg-white px-7 py-3 text-[14px] font-medium text-[#7A2040] transition-colors hover:border-[#BD2D5C] hover:bg-[#FDF2F5] sm:text-[15px]"
            >
              <span>{featuredProductsData.viewAllCta.label}</span>
              <ShopArrowRightIcon ref={arrowIconRef} size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeaturedProductsSection;
