import { motion } from 'motion/react';
import { staggerItem } from '../../../animations/animation';

const ShoppingStepCard = ({ step, className = '' }) => {
  return (
    <motion.article
      variants={staggerItem}
      className={`group relative flex min-w-0 flex-col items-center rounded-[22px] border border-[#F7E5EC] bg-[#FDF2F5] px-4 pt-7 pb-6 text-center shadow-[0_6px_18px_rgba(189,45,92,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(189,45,92,0.11)] ${className}`}
    >
      <span className="absolute top-3.5 left-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#BD2D5C] text-[12px] font-semibold text-white shadow-sm">
        {step.stepNumber}
      </span>

      <div className="mt-2 flex h-24 w-full items-center justify-center sm:h-28">
        <img
          src={step.image}
          alt={step.imageAlt}
          className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-4 font-serif text-[17px] leading-snug font-bold text-[#191820] sm:text-[18px]">
        {step.title}
      </h3>

      <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#554F59] sm:text-[13px]">
        {step.description}
      </p>
    </motion.article>
  );
};

export default ShoppingStepCard;
