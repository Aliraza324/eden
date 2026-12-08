import { motion } from 'motion/react';
import { staggerItem } from '../../../animations/animation';

const AboutPillars = ({ pillars }) => {
  return (
    <motion.div
      variants={staggerItem}
      className="mt-7 grid grid-cols-3 divide-x divide-[#DFC5CE] text-center sm:inline-grid sm:w-auto sm:text-left"
    >
      {pillars.map((pillar, index) => (
        <div
          key={pillar.id}
          className={`px-2 py-0.5 sm:py-0 ${
            index === 0
              ? 'sm:pr-6 sm:pl-0 md:pr-7'
              : index === pillars.length - 1
                ? 'sm:pr-0 sm:pl-6 sm:text-center md:pl-7'
                : 'sm:px-6 sm:text-center md:px-7'
          }`}
        >
          <p className="text-[12.5px] leading-[1.35] font-medium text-[#2A252D] min-[375px]:text-[13px] sm:text-[14.5px]">
            <span className="block">{pillar.lineOne}</span>
            <span className="block">{pillar.lineTwo}</span>
          </p>
        </div>
      ))}
    </motion.div>
  );
};

export default AboutPillars;
