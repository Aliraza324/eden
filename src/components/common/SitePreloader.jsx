import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  preloaderBackdropTransition,
  preloaderLetter,
  preloaderMoveTransition,
  preloaderTextContainer,
} from '../../animations/animation';
import { preloaderData } from '../../mockData/preloaderMockData';

const SitePreloader = () => {
  const [count, setCount] = useState(preloaderData.startCount);
  const [phase, setPhase] = useState('counting');
  const [targetOffset, setTargetOffset] = useState({ x: 0, y: -200, scale: 0.5 });

  const brandRef = useRef(null);

  useEffect(() => {
    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / preloaderData.durationMs);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      const nextCount = Math.max(
        preloaderData.startCount,
        Math.round(
          preloaderData.startCount +
            (preloaderData.endCount - preloaderData.startCount) * eased,
        ),
      );

      setCount(nextCount);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        const logoEl = document.getElementById('navbar-brand-logo');
        const brandEl = brandRef.current;

        if (logoEl && brandEl) {
          const logoRect = logoEl.getBoundingClientRect();
          const brandRect = brandEl.getBoundingClientRect();

          const dx =
            logoRect.left +
            logoRect.width / 2 -
            (brandRect.left + brandRect.width / 2);
          const dy =
            logoRect.top +
            logoRect.height / 2 -
            (brandRect.top + brandRect.height / 2);
          const ratio = logoRect.width / Math.max(1, brandRect.width);

          setTargetOffset({
            x: dx,
            y: dy,
            scale: Math.max(0.32, Math.min(0.68, ratio)),
          });
        }
        setPhase('moving');
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, []);

  if (phase === 'done') return null;

  const letters = Array.from(preloaderData.brandName);
  const isMoving = phase === 'moving';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        isMoving ? 'pointer-events-none' : ''
      }`}
    >
      {/* Blush backdrop fading out as brand glides to Navbar logo */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isMoving ? 0 : 1 }}
        transition={preloaderBackdropTransition}
        className="absolute inset-0 bg-[#FDF1F4]"
      />

      {/* Centered animated site name that glides & fades into the Navbar logo spot */}
      <motion.div
        ref={brandRef}
        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        animate={
          isMoving
            ? {
                x: targetOffset.x,
                y: targetOffset.y,
                scale: targetOffset.scale,
                opacity: [1, 0.85, 0],
              }
            : { x: 0, y: 0, scale: 1, opacity: 1 }
        }
        transition={preloaderMoveTransition}
        onAnimationComplete={() => {
          if (isMoving) setPhase('done');
        }}
        className="relative z-10 px-4 text-center"
      >
        <motion.div
          variants={preloaderTextContainer}
          initial="hidden"
          animate="visible"
          className="font-serif text-[22px] font-bold tracking-[0.1em] text-[#191820] min-[375px]:text-[26px] sm:text-[36px] md:text-[42px] lg:text-[48px]"
        >
          {letters.map((char, idx) => (
            <motion.span
              key={`${char}-${idx}`}
              variants={preloaderLetter}
              className={`inline-block ${
                char === '®' ? 'text-[#BD2D5C]' : ''
              }`}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isMoving ? 0 : 1, y: isMoving ? -6 : 0 }}
          transition={{ duration: 0.35, delay: isMoving ? 0 : 0.35 }}
          className="mt-2.5 text-[11px] tracking-[0.2em] text-[#BD2D5C] uppercase sm:text-[13px]"
        >
          {preloaderData.tagline}
        </motion.p>
      </motion.div>

      {/* Bottom-right live counter 1 -> 100 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: isMoving ? 0 : 1, y: isMoving ? 12 : 0 }}
        transition={{ duration: 0.35 }}
        className="fixed right-5 bottom-5 z-10 flex items-baseline gap-1 select-none min-[375px]:right-6 min-[375px]:bottom-6 sm:right-10 sm:bottom-9"
      >
        <span className="font-serif text-[42px] leading-none font-bold text-[#BD2D5C] tabular-nums min-[375px]:text-[48px] sm:text-[62px] lg:text-[74px]">
          {count}
        </span>
        <span className="font-serif text-[18px] font-semibold text-[#191820] sm:text-[22px]">
          %
        </span>
      </motion.div>
    </div>
  );
};

export default SitePreloader;
