import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CarouselNextIcon,
  CarouselPrevIcon,
} from '../../../assets/icons/icons';
import {
  buttonClick,
  carouselTrackTransition,
} from '../../../animations/animation';
import { bestsellersData } from '../../../mockData/bestsellersMockData';
import ProductCard from './ProductCard';

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const CarouselNavButton = ({ direction, onClick, disabled, className = '' }) => {
  const iconRef = useRef(null);
  const Icon = direction === 'prev' ? CarouselPrevIcon : CarouselNextIcon;

  return (
    <motion.button
      type="button"
      aria-label={
        direction === 'prev'
          ? bestsellersData.prevAriaLabel
          : bestsellersData.nextAriaLabel
      }
      disabled={disabled}
      {...(!disabled ? buttonClick : {})}
      onClick={onClick}
      onMouseEnter={() => !disabled && iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE1E6] bg-white text-[#2B262D] shadow-[0_6px_18px_rgba(25,24,32,0.08)] transition-all ${
        disabled
          ? 'cursor-not-allowed opacity-40'
          : 'cursor-pointer hover:border-[#BD2D5C]/40 hover:text-[#BD2D5C]'
      } ${className}`}
    >
      <Icon ref={iconRef} size={18} />
    </motion.button>
  );
};

const BestsellerCarousel = ({ products }) => {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, products.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const canScroll = maxIndex > 0;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div className="relative mt-9 sm:mt-11 lg:px-14">
      {canScroll && (
        <>
          <CarouselNavButton
            direction="prev"
            onClick={handlePrev}
            disabled={!canScroll}
            className="absolute top-1/2 left-0 z-20 hidden -translate-y-1/2 lg:flex"
          />
          <CarouselNavButton
            direction="next"
            onClick={handleNext}
            disabled={!canScroll}
            className="absolute top-1/2 right-0 z-20 hidden -translate-y-1/2 lg:flex"
          />
        </>
      )}

      <div className="-mx-3 overflow-hidden py-4 sm:-mx-3.5">
        <motion.div
          animate={{ x: `-${(safeIndex * 100) / visibleCount}%` }}
          transition={carouselTrackTransition}
          className="flex"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-full shrink-0 px-3 sm:w-1/2 sm:px-3.5 lg:w-1/4"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>
      </div>

      {canScroll && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <CarouselNavButton
            direction="prev"
            onClick={handlePrev}
            disabled={!canScroll}
            className="lg:hidden"
          />

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  safeIndex === idx
                    ? 'w-6 bg-[#BD2D5C]'
                    : 'w-2 bg-[#E3C8D2] hover:bg-[#BD2D5C]/60'
                }`}
              />
            ))}
          </div>

          <CarouselNavButton
            direction="next"
            onClick={handleNext}
            disabled={!canScroll}
            className="lg:hidden"
          />
        </div>
      )}
    </div>
  );
};

export default BestsellerCarousel;
