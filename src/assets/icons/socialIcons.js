import { createElement, forwardRef, useImperativeHandle } from 'react';
import { motion, useAnimation } from 'motion/react';

const createCustomAnimatedSvgIcon = (displayName, renderChildren) => {
  const CustomIcon = forwardRef(({ size = 18, className = '' }, ref) => {
    const controls = useAnimation();

    useImperativeHandle(ref, () => ({
      startAnimation: () =>
        controls.start({
          scale: [1, 1.15, 1],
          transition: { duration: 0.35, ease: 'easeInOut' },
        }),
      stopAnimation: () =>
        controls.start({
          scale: 1,
          transition: { duration: 0.2 },
        }),
    }));

    return createElement(
      'div',
      { className: `pointer-events-none inline-flex ${className}`.trim() },
      createElement(
        motion.svg,
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.85,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          animate: controls,
        },
        ...renderChildren(),
      ),
    );
  });

  CustomIcon.displayName = displayName;
  return CustomIcon;
};

export const SocialInstagramIcon = createCustomAnimatedSvgIcon(
  'SocialInstagramIcon',
  () => [
    createElement('rect', {
      key: 'r',
      width: '20',
      height: '20',
      x: '2',
      y: '2',
      rx: '5',
      ry: '5',
    }),
    createElement('path', {
      key: 'p',
      d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z',
    }),
    createElement('line', {
      key: 'l',
      x1: '17.5',
      x2: '17.51',
      y1: '6.5',
      y2: '6.5',
    }),
  ],
);

export const SocialFacebookIcon = createCustomAnimatedSvgIcon(
  'SocialFacebookIcon',
  () => [
    createElement('path', {
      key: 'f',
      d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
    }),
  ],
);

export const SocialYoutubeIcon = createCustomAnimatedSvgIcon(
  'SocialYoutubeIcon',
  () => [
    createElement('path', {
      key: 'y1',
      d: 'M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17',
    }),
    createElement('path', {
      key: 'y2',
      d: 'm10 15 5-3-5-3v6z',
    }),
  ],
);

export const SocialPinterestIcon = createCustomAnimatedSvgIcon(
  'SocialPinterestIcon',
  () => [
    createElement('circle', { key: 'c', cx: '12', cy: '12', r: '9' }),
    createElement('path', {
      key: 'p',
      d: 'M10 17l1.5-6.5M9.5 13c-.8-.6-1.2-1.8-.8-3 .5-1.5 2.1-2.5 3.8-2.3 1.9.2 3.1 1.6 2.8 3.5-.3 1.7-1.6 2.8-3 2.5-.6-.1-1-.5-1.2-.9',
    }),
  ],
);

export const SocialTikTokIcon = createCustomAnimatedSvgIcon(
  'SocialTikTokIcon',
  () => [
    createElement('path', {
      key: 't',
      d: 'M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5',
    }),
  ],
);

export const FooterMailIcon = createCustomAnimatedSvgIcon(
  'FooterMailIcon',
  () => [
    createElement('rect', {
      key: 'r',
      width: '20',
      height: '16',
      x: '2',
      y: '4',
      rx: '2',
    }),
    createElement('path', {
      key: 'm',
      d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7',
    }),
  ],
);
