import cleanserImg from '../assets/images/Gentle Face Cleanser product photo.png';
import serumImg from '../assets/images/Vitamin C Face Serum product photo.png';
import detoxTeaImg from '../assets/images/Herbal Detox Tea product photo.png';
import granolaImg from '../assets/images/Organic Granola product photo.png';

export const featuredProductsData = {
  eyebrow: 'FEATURED PRODUCTS',
  headingPrimary: 'Our Featured',
  headingAccent: 'Picks',
  subtitle: 'A handpicked selection of our most loved natural products.',
  addToCartLabel: 'Add to Cart',
  addedLabel: 'Added to Cart',
  wishlistAriaLabel: 'Toggle wishlist',
  viewAllCta: {
    label: 'View All Products',
    to: '/shop',
  },
  products: [
    {
      id: 'gentle-face-cleanser',
      category: 'Skincare',
      title: 'Gentle Face Cleanser',
      description:
        'A mild, natural cleanser that deeply cleanses and refreshes your skin.',
      rating: 5,
      reviewLabel: '(328 Reviews)',
      price: '$18.99',
      image: cleanserImg,
      imageAlt: 'Éden de Nature Gentle Face Cleanser pump bottle',
    },
    {
      id: 'featured-vitamin-c-serum',
      category: 'Beauty',
      title: 'Vitamin C Face Serum',
      description:
        'A powerful antioxidant blend that brightens and evens your skin tone.',
      rating: 5,
      reviewLabel: '(415 Reviews)',
      price: '$24.99',
      image: serumImg,
      imageAlt: 'Éden de Nature Vitamin C Face Serum dropper bottle',
    },
    {
      id: 'herbal-detox-tea',
      category: 'Wellness',
      title: 'Herbal Detox Tea',
      description:
        'A soothing herbal blend that supports natural cleansing and balance.',
      rating: 5,
      reviewLabel: '(287 Reviews)',
      price: '$16.99',
      image: detoxTeaImg,
      imageAlt: 'Éden de Nature Herbal Detox Tea tin and teacup',
    },
    {
      id: 'featured-organic-granola',
      category: 'Organic Food',
      title: 'Organic Granola',
      description:
        'A wholesome and delicious blend of natural grains, nuts and dried fruits.',
      rating: 5,
      reviewLabel: '(392 Reviews)',
      price: '$12.99',
      image: granolaImg,
      imageAlt: 'Éden de Nature Organic Granola jar with fresh berries',
    },
  ],
};
