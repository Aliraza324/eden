import { motion } from 'motion/react';
import {
  defaultViewport,
  fadeInUp,
  staggerContainer,
} from '../../animations/animation';
import { collectionsData } from '../../mockData/collectionsMockData';
import CollectionCard from './collections/CollectionCard';

const CollectionsSection = () => {
  return (
    <section
      id="collections"
      className="w-full bg-white px-4 py-14 min-[375px]:px-5 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 lg:py-22 xl:px-12 xl:py-24"
    >
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-[660px] text-center"
        >
          <h2 className="font-serif text-[28px] leading-[1.15] font-bold tracking-tight min-[375px]:text-[32px] sm:text-[38px] md:text-[42px] lg:text-[46px]">
            <span className="text-[#191820]">
              {collectionsData.headingPrimary}{' '}
            </span>
            <span className="text-[#BD2D5C]">
              {collectionsData.headingAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#4A444D] sm:text-[15px] md:text-[16px]">
            {collectionsData.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 xl:gap-7"
        >
          {collectionsData.items.map((item) => (
            <CollectionCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CollectionsSection;
