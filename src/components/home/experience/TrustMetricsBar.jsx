import { useRef } from 'react';
import { motion } from 'motion/react';
import { TRUST_METRIC_ICONS } from '../../../assets/icons/icons';
import { staggerItem } from '../../../animations/animation';

const TrustMetricItem = ({ metric }) => {
  const iconRef = useRef(null);
  const IconComponent = TRUST_METRIC_ICONS[metric.iconKey];

  return (
    <div
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className="group flex min-w-0 cursor-default items-center justify-start gap-3 px-2 py-2 sm:justify-center lg:px-5"
    >
      <div className="flex shrink-0 items-center justify-center text-[#BD2D5C]">
        {IconComponent && <IconComponent ref={iconRef} size={26} />}
      </div>
      <div className="min-w-0 text-left">
        <p className="font-serif text-[15px] leading-snug font-bold text-[#191820] transition-colors group-hover:text-[#BD2D5C] sm:text-[16px]">
          {metric.title}
        </p>
        <p className="text-[12px] leading-snug text-[#554F59] sm:text-[12.5px]">
          {metric.subtitle}
        </p>
      </div>
    </div>
  );
};

const TrustMetricsBar = ({ metrics }) => {
  return (
    <motion.div
      variants={staggerItem}
      className="mt-10 grid grid-cols-1 gap-4 border-t border-[#F3E7EC] pt-8 min-[440px]:grid-cols-2 sm:mt-12 md:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E8D5DC] lg:border-t-0 lg:pt-2"
    >
      {metrics.map((metric) => (
        <TrustMetricItem key={metric.id} metric={metric} />
      ))}
    </motion.div>
  );
};

export default TrustMetricsBar;
