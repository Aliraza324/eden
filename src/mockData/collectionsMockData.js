import skincareImg from '../assets/images/Skincare & Beauty still life.png';
import wellnessImg from '../assets/images/Natural Wellness still life.png';
import organicFoodImg from '../assets/images/Organic Food still life.png';
import lifestyleImg from '../assets/images/Lifestyle Products still life.png';

export const collectionsData = {
  headingPrimary: 'Explore Our',
  headingAccent: 'Collections',
  subtitle:
    'Thoughtfully curated products for your beauty, wellness and natural lifestyle.',
  items: [
    {
      id: 'skincare-beauty',
      title: 'Skincare & Beauty',
      description:
        'Discover products designed to support your everyday skincare and beauty routine.',
      ctaLabel: 'Explore Skincare',
      to: '/skincare',
      image: skincareImg,
      imageAlt: 'Skincare and beauty serum bottle and cream jar',
      iconKey: 'skincare',
    },
    {
      id: 'natural-wellness',
      title: 'Natural Wellness',
      description:
        'Explore wellness essentials for a balanced lifestyle.',
      ctaLabel: 'Explore Wellness',
      to: '/wellness',
      image: wellnessImg,
      imageAlt: 'Natural wellness supplement jars and botanical leaves',
      iconKey: 'wellness',
    },
    {
      id: 'organic-food',
      title: 'Organic Food',
      description:
        'Discover organic food products and natural everyday essentials.',
      ctaLabel: 'Explore Organic Food',
      to: '/organic-food',
      image: organicFoodImg,
      imageAlt: 'Organic granola bowl with berries, oats, and honey jar',
      iconKey: 'food',
    },
    {
      id: 'lifestyle-products',
      title: 'Lifestyle Products',
      description:
        'Thoughtfully selected products for a more natural lifestyle.',
      ctaLabel: 'Explore Products',
      to: '/shop',
      image: lifestyleImg,
      imageAlt: 'Natural reed diffuser, candle, and soft cotton towel',
      iconKey: 'lifestyle',
    },
  ],
};
