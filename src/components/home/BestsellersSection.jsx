import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  defaultViewport,
  fadeInUp,
  staggerContainer,
} from '../../animations/animation';
import { bestsellersData } from '../../mockData/bestsellersMockData';
import BestsellerCarousel from './bestsellers/BestsellerCarousel';
import BestsellerFilters from './bestsellers/BestsellerFilters';

const BestsellersSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return bestsellersData.products;
    return bestsellersData.products.filter(
      (item) => item.categoryId === activeFilter,
    );
  }, [activeFilter]);

  return (
    <section
      id="bestsellers"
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
          variants={fadeInUp}
          className="mx-auto max-w-[680px] text-center"
        >
          <h2 className="font-serif text-[28px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="text-[#191820]">
              {bestsellersData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">
              {bestsellersData.headingAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#4A444D] sm:text-[15px] md:text-[16px]">
            {bestsellersData.subtitle}
          </p>
        </motion.div>

        <BestsellerFilters
          filters={bestsellersData.filters}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />

        <BestsellerCarousel
          key={activeFilter}
          products={filteredProducts}
        />
      </motion.div>
    </section>
  );
};

export default BestsellersSection;
