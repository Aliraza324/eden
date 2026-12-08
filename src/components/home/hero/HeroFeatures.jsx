import { useRef } from 'react';
import { motion } from 'motion/react';
import { HERO_FEATURE_ICONS } from '../../../assets/icons/icons';
import { heroItem } from '../../../animations/animation';

const HeroFeatureItem = ({ item }) => {
  const iconRef = useRef(null);
  const IconComponent = HERO_FEATURE_ICONS[item.iconKey];

  return (
    <div
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className="group flex min-w-0 cursor-default items-center gap-2.5 sm:gap-3"
    >
      <div className="flex shrink-0 items-center justify-center text-[#BD2D5C]">
        {IconComponent && <IconComponent ref={iconRef} size={22} />}
      </div>
      <div className="text-[12.5px] leading-[1.3] font-medium text-[#2A252D] transition-colors group-hover:text-[#BD2D5C] min-[375px]:text-[13px] sm:text-[14px]">
        <span className="block">{item.lineOne}</span>
        <span className="block">{item.lineTwo}</span>
      </div>
    </div>
  );
};

const HeroFeatures = ({ features }) => {
  return (
    <motion.div
      variants={heroItem}
      className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-x-0 sm:gap-y-4"
    >
      {features.map((item, index) => (
        <div
          key={item.id}
          className={`flex items-center ${
            index === features.length - 1 ? 'col-span-2 sm:col-span-1' : ''
          }`}
        >
          {index > 0 && (
            <span
              aria-hidden="true"
              className="mx-4 hidden h-9 w-px bg-[#DFC5CE] sm:inline-block lg:mx-5"
            />
          )}
          <HeroFeatureItem item={item} />
        </div>
      ))}
    </motion.div>
  );
};

export default HeroFeatures;
