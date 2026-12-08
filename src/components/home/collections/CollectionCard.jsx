import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  COLLECTION_ICONS,
  ShopArrowRightIcon,
} from '../../../assets/icons/icons';
import {
  buttonClick,
  staggerItem,
} from '../../../animations/animation';

const CollectionCard = ({ item }) => {
  const badgeIconRef = useRef(null);
  const arrowIconRef = useRef(null);
  const BadgeIcon = COLLECTION_ICONS[item.iconKey];

  return (
    <motion.article
      variants={staggerItem}
      onMouseEnter={() => badgeIconRef.current?.startAnimation()}
      onMouseLeave={() => badgeIconRef.current?.stopAnimation()}
      className="group flex min-w-0 flex-col rounded-[22px] border border-[#F3E7EC] bg-white shadow-[0_10px_28px_rgba(25,24,32,0.05)] transition-shadow duration-300 hover:shadow-[0_16px_38px_rgba(189,45,92,0.12)]"
    >
      <div className="relative aspect-[4/3] w-full rounded-t-[22px] bg-[#FDF1F4]">
        <div className="h-full w-full overflow-hidden rounded-t-[22px]">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="absolute bottom-0 left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#FDF2F5] text-[#BD2D5C] shadow-[0_6px_16px_rgba(189,45,92,0.12)] sm:h-[52px] sm:w-[52px]">
          {BadgeIcon && <BadgeIcon ref={badgeIconRef} size={22} />}
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center px-4 pt-9 pb-6 text-center min-[375px]:px-5 sm:px-6 sm:pt-10 sm:pb-7">
        <h3 className="font-serif text-[20px] leading-snug font-bold text-[#191820] sm:text-[21px] xl:text-[22px]">
          {item.title}
        </h3>

        <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.55] text-[#4E4852] sm:text-[14px]">
          {item.description}
        </p>

        <motion.div
          {...buttonClick}
          onMouseEnter={() => arrowIconRef.current?.startAnimation()}
          onMouseLeave={() => arrowIconRef.current?.stopAnimation()}
          className="mt-5 w-full max-w-[230px]"
        >
          <Link
            to={item.to}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#BD2D5C] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_6px_18px_rgba(189,45,92,0.24)] transition-colors hover:bg-[#A6244E] sm:text-[14px]"
          >
            <span>{item.ctaLabel}</span>
            <ShopArrowRightIcon ref={arrowIconRef} size={15} />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
};

export default CollectionCard;
