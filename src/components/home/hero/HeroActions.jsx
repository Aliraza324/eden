import { useRef } from 'react';
import { motion } from 'motion/react';
import {
  ShopArrowRightIcon,
  ShopCartIcon,
} from '../../../assets/icons/icons';
import {
  buttonClick,
  heroItem,
  subtleButtonClick,
} from '../../../animations/animation';

const HeroActions = ({ primaryCta, secondaryCta }) => {
  const cartIconRef = useRef(null);
  const arrowIconRef = useRef(null);

  const handlePrimaryEnter = () => {
    cartIconRef.current?.startAnimation();
    arrowIconRef.current?.startAnimation();
  };

  const handlePrimaryLeave = () => {
    cartIconRef.current?.stopAnimation();
    arrowIconRef.current?.stopAnimation();
  };

  return (
    <motion.div
      variants={heroItem}
      className="mt-7 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:mt-9 sm:gap-4"
    >
      <motion.a
        href={primaryCta.href}
        {...buttonClick}
        onMouseEnter={handlePrimaryEnter}
        onMouseLeave={handlePrimaryLeave}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#BD2D5C] px-5 py-3 text-[14px] font-medium text-white shadow-[0_10px_24px_rgba(189,45,92,0.28)] transition-colors hover:bg-[#A6244E] min-[480px]:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]"
      >
        <ShopCartIcon ref={cartIconRef} size={18} />
        <span>{primaryCta.label}</span>
        <ShopArrowRightIcon ref={arrowIconRef} size={17} />
      </motion.a>

      <motion.a
        href={secondaryCta.href}
        {...subtleButtonClick}
        className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-[#D98BA4] bg-white/55 px-5 py-3 text-[14px] font-medium text-[#2A2229] transition-colors hover:border-[#BD2D5C] hover:bg-white/85 min-[480px]:w-auto sm:bg-white/40 sm:px-7 sm:py-3.5 sm:text-[15px]"
      >
        {secondaryCta.label}
      </motion.a>
    </motion.div>
  );
};

export default HeroActions;
