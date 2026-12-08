import { createElement, forwardRef } from 'react';
import {
  ArrowRightIcon,
  CartIcon,
  FeatherIcon,
  HeartIcon,
  MenuIcon,
  SparklesIcon,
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

export const HERO_FEATURE_ICONS = {
  leaf: FeatureLeafIcon,
  natural: FeatureNaturalIcon,
  heart: FeatureHeartIcon,
};
