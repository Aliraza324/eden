import reviewsBg from '../assets/images/Gemini_Generated_Image_3h11c43h11c43h11.jpg';
import creamImg from '../assets/images/Hydrating Face Cream product photo.png';
import wellnessBlendImg from '../assets/images/Daily Wellness Blend product photo.png';
import granolaImg from '../assets/images/Organic Granola product photo.png';
import serumImg from '../assets/images/Vitamin C Face Serum product photo.png';
import lifestyleImg from '../assets/images/Lifestyle Products still life.png';
import ayeshaAvatar from '../assets/images/reviewer-ayesha.jpg';
import saraAvatar from '../assets/images/reviewer-zainab.jpg';
import hiraAvatar from '../assets/images/reviewer-hira.jpg';

export const reviewsData = {
  backgroundImage: reviewsBg,
  backgroundAlt: 'Soft floral blush backdrop',
  eyebrow: 'CUSTOMER REVIEWS',
  headingPrimary: 'What Our',
  headingAccent: 'Customers Say',
  subtitle: 'Real experiences from our happy customers.',
  prevAriaLabel: 'Previous reviews',
  nextAriaLabel: 'Next reviews',
  summary: {
    score: '4.8',
    maxScore: '/5',
    ratingValue: 4.5,
    caption: 'Based on 2,450+ verified reviews',
    breakdown: [
      { stars: 5, percent: 82 },
      { stars: 4, percent: 13 },
      { stars: 3, percent: 3 },
      { stars: 2, percent: 1 },
      { stars: 1, percent: 1 },
    ],
  },
  reviews: [
    {
      id: 'ayesha-khan',
      name: 'Ayesha Khan',
      avatar: ayeshaAvatar,
      badge: 'Verified Buyer',
      rating: 5,
      quote:
        '“The face cream is amazing! My skin feels so much smoother and hydrated. Totally in love with the quality.”',
      productImage: creamImg,
      productAlt: 'Hydrating Face Cream jar',
    },
    {
      id: 'sara-malik',
      name: 'Sara Malik',
      avatar: saraAvatar,
      badge: 'Verified Buyer',
      rating: 5,
      quote:
        '“Great collection of natural wellness products. I’ve noticed a real difference in my energy and overall wellbeing.”',
      productImage: wellnessBlendImg,
      productAlt: 'Daily Wellness Blend bottle',
    },
    {
      id: 'hira-fatima',
      name: 'Hira Fatima',
      avatar: hiraAvatar,
      badge: 'Verified Buyer',
      rating: 5,
      quote:
        '“I love that they offer organic and high-quality products in one place. The delivery was quick and the packaging was beautiful too!”',
      productImage: granolaImg,
      productAlt: 'Organic Granola jar with berries',
    },
    {
      id: 'zainab-tariq',
      name: 'Zainab Tariq',
      avatar: saraAvatar,
      badge: 'Verified Buyer',
      rating: 5,
      quote:
        '“My skin looks noticeably brighter since adding the Vitamin C serum to my morning routine. Gentle, light, and absorbs effortlessly.”',
      productImage: serumImg,
      productAlt: 'Vitamin C Face Serum bottle',
    },
    {
      id: 'amna-siddiqui',
      name: 'Amna Siddiqui',
      avatar: hiraAvatar,
      badge: 'Verified Buyer',
      rating: 5,
      quote:
        '“Everything arrived thoughtfully packed and feels genuinely pure. The botanical reed diffuser transformed my whole living space.”',
      productImage: lifestyleImg,
      productAlt: 'Botanical reed diffuser and candle',
    },
  ],
};
