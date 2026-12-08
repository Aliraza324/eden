import { useRef } from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ICONS } from '../../../assets/icons/icons';
import { staggerItem } from '../../../animations/animation';

const WhyChooseCard = ({ reason }) => {
  const iconRef = useRef(null);
  const IconComponent = WHY_CHOOSE_ICONS[reason.iconKey];

  return (
    <motion.div
      variants={staggerItem}
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className="group flex min-w-0 cursor-default flex-col items-center rounded-2xl border border-white/90 bg-white/75 px-3.5 py-4 text-center shadow-[0_6px_20px_rgba(189,45,92,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_12px_26px_rgba(189,45,92,0.12)] sm:px-4 sm:py-5"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBE9EF] text-[#BD2D5C]">
        {IconComponent && <IconComponent ref={iconRef} size={20} />}
      </div>

      <h3 className="mt-3 font-serif text-[14.5px] leading-snug font-bold text-[#191820] sm:text-[15px]">
        {reason.title}
      </h3>

      <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#554F59] sm:text-[12px]">
        {reason.description}
      </p>
    </motion.div>
  );
};

export default WhyChooseCard;
