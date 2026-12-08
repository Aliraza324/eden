import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CarouselNextIcon,
  CarouselPrevIcon,
} from '../../../assets/icons/icons';
import {
  buttonClick,
  carouselTrackTransition,
  staggerItem,
} from '../../../animations/animation';
import { reviewsData } from '../../../mockData/reviewsMockData';
import ReviewCard from './ReviewCard';

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const ReviewNavButton = ({ direction, onClick, className = '' }) => {
  const iconRef = useRef(null);
  const Icon = direction === 'prev' ? CarouselPrevIcon : CarouselNextIcon;

  return (
    <motion.button
      type="button"
      aria-label={
        direction === 'prev'
          ? reviewsData.prevAriaLabel
          : reviewsData.nextAriaLabel
      }
      {...buttonClick}
      onClick={onClick}
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#EFE1E6] bg-white text-[#2B262D] shadow-[0_6px_18px_rgba(25,24,32,0.08)] transition-colors hover:border-[#BD2D5C]/40 hover:text-[#BD2D5C] sm:h-10 sm:w-10 ${className}`}
    >
      <Icon ref={iconRef} size={18} />
    </motion.button>
  );
};

const ReviewCarousel = ({ reviews }) => {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const canScroll = maxIndex > 0;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <motion.div variants={staggerItem} className="relative min-w-0 flex-1 lg:px-12">
      {canScroll && (
        <>
          <ReviewNavButton
            direction="prev"
            onClick={handlePrev}
            className="absolute top-1/2 left-0 z-20 hidden -translate-y-1/2 lg:flex"
          />
          <ReviewNavButton
            direction="next"
            onClick={handleNext}
            className="absolute top-1/2 right-0 z-20 hidden -translate-y-1/2 lg:flex"
          />
        </>
      )}

      <div className="-mx-2.5 overflow-hidden py-3 sm:-mx-3">
        <motion.div
          animate={{ x: `-${(safeIndex * 100) / visibleCount}%` }}
          transition={carouselTrackTransition}
          className="flex"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="w-full shrink-0 px-2.5 sm:w-1/2 sm:px-3 lg:w-1/3"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </motion.div>
      </div>

      {canScroll && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <ReviewNavButton
            direction="prev"
            onClick={handlePrev}
            className="lg:hidden"
          />

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Review slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  safeIndex === idx
                    ? 'w-2.5 bg-[#BD2D5C]'
                    : 'w-2 bg-[#E3C8D2] hover:bg-[#BD2D5C]/60'
                }`}
              />
            ))}
          </div>

          <ReviewNavButton
            direction="next"
            onClick={handleNext}
            className="lg:hidden"
          />
        </div>
      )}
    </motion.div>
  );
};

export default ReviewCarousel;
