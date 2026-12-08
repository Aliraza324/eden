import footerBg from '../assets/images/2dacb91d1730fdfb16f71e367219bb0bad29cb1a.png';
import logoImg from '../assets/images/logo.png';

export const footerData = {
  backgroundImage: footerBg,
  backgroundAlt: 'Soft pink botanical footer backdrop',
  logo: logoImg,
  logoAlt: 'Éden de Nature',
  tagline: 'Natural Wellness | Beauty | Organic Living',
  socials: [
    { id: 'instagram', label: 'Instagram', iconKey: 'instagram', to: '/shop' },
    { id: 'facebook', label: 'Facebook', iconKey: 'facebook', to: '/shop' },
    { id: 'youtube', label: 'YouTube', iconKey: 'youtube', to: '/shop' },
    { id: 'pinterest', label: 'Pinterest', iconKey: 'pinterest', to: '/shop' },
    { id: 'tiktok', label: 'TikTok', iconKey: 'tiktok', to: '/shop' },
  ],
  columns: [
    {
      id: 'shop',
      title: 'Shop',
      links: [
        { label: 'Skincare', to: '/skincare' },
        { label: 'Beauty', to: '/shop' },
        { label: 'Wellness', to: '/wellness' },
        { label: 'Organic Food', to: '/organic-food' },
        { label: 'Lifestyle', to: '/shop' },
      ],
    },
    {
      id: 'about',
      title: 'About Us',
      links: [
        { label: 'Our Story', to: '/about' },
        { label: 'Why Choose Us', to: '/about' },
        { label: 'Sustainability', to: '/about' },
        { label: 'Blog', to: '/about' },
        { label: 'Careers', to: '/contact' },
      ],
    },
    {
      id: 'help',
      title: 'Help',
      links: [
        { label: 'FAQs', to: '/contact' },
        { label: 'Shipping & Delivery', to: '/contact' },
        { label: 'Returns & Refunds', to: '/contact' },
        { label: 'Track Your Order', to: '/contact' },
        { label: 'Contact Us', to: '/contact' },
      ],
    },
  ],
  newsletter: {
    title: 'Join Our Newsletter',
    description:
      'Get the latest updates, new arrivals and exclusive offers delivered to your inbox.',
    placeholder: 'Enter your email address',
    buttonLabel: 'Subscribe',
    successMessage: 'Thank you for subscribing to Éden de Nature!',
    errorMessage: 'Please enter a valid email address.',
  },
  copyright: '© 2026 Éden de Nature. All rights reserved.',
  trustBadges: [
    {
      id: 'delivery',
      iconKey: 'delivery',
      label: 'Fast & Reliable Delivery',
    },
    {
      id: 'payment',
      iconKey: 'payment',
      label: 'Secure Payments',
    },
    {
      id: 'natural',
      iconKey: 'natural',
      label: 'Authentic & Natural Products',
    },
  ],
  legalLinks: [
    { id: 'privacy', label: 'Privacy Policy', to: '/privacy-policy' },
    { id: 'terms', label: 'Terms & Conditions', to: '/terms' },
  ],
};
