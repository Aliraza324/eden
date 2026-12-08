import { motion } from 'motion/react';
import { buttonClick, fadeInUp } from '../../../animations/animation';

const BestsellerFilters = ({ filters, activeFilter, onSelectFilter }) => {
  return (
    <motion.div
      variants={fadeInUp}
      className="mt-6 flex flex-wrap items-center justify-center gap-2 min-[375px]:gap-2.5 sm:mt-7 sm:gap-3"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <motion.button
            key={filter.id}
            type="button"
            {...buttonClick}
            onClick={() => onSelectFilter(filter.id)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-colors min-[375px]:px-5 min-[375px]:py-2 sm:text-[13.5px] ${
              isActive
                ? 'border-[#BD2D5C] bg-[#BD2D5C] text-white shadow-[0_6px_16px_rgba(189,45,92,0.22)]'
                : 'border-[#E6B8C8] bg-white text-[#2B262D] hover:border-[#BD2D5C] hover:text-[#BD2D5C]'
            }`}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default BestsellerFilters;
