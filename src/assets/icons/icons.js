import { createElement, forwardRef, useImperativeHandle } from 'react';
import { motion, useAnimation } from 'motion/react';
import {
  ArrowRightIcon,
  BananaIcon,
  CartIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FeatherIcon,
  HeartHandshakeIcon,
  HeartIcon,
  HomeIcon,
  MenuIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
  UserIcon,
  UsersRoundIcon,
  XIcon,
} from 'lucide-animated';
import {
  FooterMailIcon,
  SocialFacebookIcon,
  SocialInstagramIcon,
  SocialPinterestIcon,
  SocialTikTokIcon,
  SocialYoutubeIcon,
} from './socialIcons';

// Wrap lucide-animated icons so hovering the icon directly never animates it.
// Animation only runs when a parent container triggers ref.current?.startAnimation().
const createParentControlledIcon = (IconComponent, displayName) => {
  const ControlledIcon = forwardRef(({ className = '', ...props }, ref) =>
    createElement(IconComponent, {
      ref,
      animateOnHover: false,
      className: `pointer-events-none ${className}`.trim(),
      ...props,
    }),
  );

  ControlledIcon.displayName = displayName;
  return ControlledIcon;
};

export const NavUserIcon = createParentControlledIcon(UserIcon, 'NavUserIcon');
export const NavCartIcon = createParentControlledIcon(CartIcon, 'NavCartIcon');
export const NavMenuIcon = createParentControlledIcon(MenuIcon, 'NavMenuIcon');
export const NavCloseIcon = createParentControlledIcon(XIcon, 'NavCloseIcon');

export const FeatureLeafIcon = createParentControlledIcon(
  FeatherIcon,
  'FeatureLeafIcon',
);
export const FeatureNaturalIcon = createParentControlledIcon(
  SparklesIcon,
  'FeatureNaturalIcon',
);
export const FeatureHeartIcon = createParentControlledIcon(
  HeartIcon,
  'FeatureHeartIcon',
);

export const ShopCartIcon = createParentControlledIcon(CartIcon, 'ShopCartIcon');
export const ShopArrowRightIcon = createParentControlledIcon(
  ArrowRightIcon,
  'ShopArrowRightIcon',
);
export const CarouselPrevIcon = createParentControlledIcon(
  ChevronLeftIcon,
  'CarouselPrevIcon',
);
export const CarouselNextIcon = createParentControlledIcon(
  ChevronRightIcon,
  'CarouselNextIcon',
);

export const CollectionSkincareIcon = createParentControlledIcon(
  SparklesIcon,
  'CollectionSkincareIcon',
);
export const CollectionWellnessIcon = createParentControlledIcon(
  FeatherIcon,
  'CollectionWellnessIcon',
);
export const CollectionFoodIcon = createParentControlledIcon(
  BananaIcon,
  'CollectionFoodIcon',
);
export const CollectionLifestyleIcon = createParentControlledIcon(
  HomeIcon,
  'CollectionLifestyleIcon',
);

export const HERO_FEATURE_ICONS = {
  leaf: FeatureLeafIcon,
  natural: FeatureNaturalIcon,
  heart: FeatureHeartIcon,
};

export const COLLECTION_ICONS = {
  skincare: CollectionSkincareIcon,
  wellness: CollectionWellnessIcon,
  food: CollectionFoodIcon,
  lifestyle: CollectionLifestyleIcon,
};

export const WhyQualityIcon = createParentControlledIcon(
  ShieldCheckIcon,
  'WhyQualityIcon',
);
export const WhyPaymentIcon = createParentControlledIcon(
  CreditCardIcon,
  'WhyPaymentIcon',
);
export const WhyDeliveryIcon = createParentControlledIcon(
  TruckIcon,
  'WhyDeliveryIcon',
);
export const WhySupportIcon = createParentControlledIcon(
  HeartHandshakeIcon,
  'WhySupportIcon',
);

export const WHY_CHOOSE_ICONS = {
  leaf: FeatureLeafIcon,
  sparkles: FeatureNaturalIcon,
  quality: WhyQualityIcon,
  payment: WhyPaymentIcon,
  delivery: WhyDeliveryIcon,
  support: WhySupportIcon,
};

export const TrustCustomersIcon = createParentControlledIcon(
  UsersRoundIcon,
  'TrustCustomersIcon',
);

// Custom parent-controlled Star icon (not bundled in lucide-animated)
export const TrustRatingIcon = forwardRef(({ size = 24, className = '' }, ref) => {
  const controls = useAnimation();

  useImperativeHandle(ref, () => ({
    startAnimation: () =>
      controls.start({
        scale: [1, 1.18, 1],
        rotate: [0, -10, 10, 0],
        transition: { duration: 0.45, ease: 'easeInOut' },
      }),
    stopAnimation: () =>
      controls.start({
        scale: 1,
        rotate: 0,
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
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        animate: controls,
      },
      createElement('polygon', {
        points:
          '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
      }),
    ),
  );
});
TrustRatingIcon.displayName = 'TrustRatingIcon';

export const TRUST_METRIC_ICONS = {
  customers: TrustCustomersIcon,
  rating: TrustRatingIcon,
  verified: WhyQualityIcon,
  quality: FeatureLeafIcon,
};

export const ReviewVerifiedIcon = createParentControlledIcon(
  CheckIcon,
  'ReviewVerifiedIcon',
);

export {
  FooterMailIcon,
  SocialFacebookIcon,
  SocialInstagramIcon,
  SocialPinterestIcon,
  SocialTikTokIcon,
  SocialYoutubeIcon,
};

export const FOOTER_SOCIAL_ICONS = {
  instagram: SocialInstagramIcon,
  facebook: SocialFacebookIcon,
  youtube: SocialYoutubeIcon,
  pinterest: SocialPinterestIcon,
  tiktok: SocialTikTokIcon,
};

export const FOOTER_BADGE_ICONS = {
  delivery: WhyDeliveryIcon,
  payment: WhyQualityIcon,
  natural: FeatureLeafIcon,
};
