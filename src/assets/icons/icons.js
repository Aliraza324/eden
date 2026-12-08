import { createElement, forwardRef } from 'react';
import {
  ArrowRightIcon,
  BananaIcon,
  CartIcon,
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
  XIcon,
} from 'lucide-animated';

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
