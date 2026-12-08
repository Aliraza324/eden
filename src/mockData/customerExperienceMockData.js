import exploreImg from '../assets/images/image 41.png';
import selectImg from '../assets/images/image 41 (1).png';
import addToCartImg from '../assets/images/image 41 (2).png';
import checkoutImg from '../assets/images/image 41 (3).png';
import receiveImg from '../assets/images/image 41 (4).png';

export const customerExperienceData = {
  eyebrow: 'CUSTOMER EXPERIENCE',
  headingPrimary: 'Shopping Made',
  headingAccent: 'Simple',
  subtitle:
    'A smooth and convenient shopping journey from discovery to delivery.',
  steps: [
    {
      id: 'explore',
      stepNumber: '01',
      title: 'Explore',
      description: 'your favourite collections.',
      image: exploreImg,
      imageAlt: 'Laptop displaying Éden de Nature collections',
    },
    {
      id: 'select',
      stepNumber: '02',
      title: 'Select',
      description: 'your preferred products.',
      image: selectImg,
      imageAlt: 'Skincare serum bottle and hydrating cream jar',
    },
    {
      id: 'add-to-cart',
      stepNumber: '03',
      title: 'Add to Cart',
      description: 'add products to your shopping cart.',
      image: addToCartImg,
      imageAlt: 'Pink shopping cart filled with wellness products',
    },
    {
      id: 'checkout',
      stepNumber: '04',
      title: 'Checkout',
      description: 'complete secure checkout.',
      image: checkoutImg,
      imageAlt: 'Payment card with verified security shield',
    },
    {
      id: 'receive',
      stepNumber: '05',
      title: 'Receive',
      description: 'your order at your doorstep.',
      image: receiveImg,
      imageAlt: 'Eco delivery parcel with leaf mark and location pin',
    },
  ],
  trustMetrics: [
    {
      id: 'happy-customers',
      iconKey: 'customers',
      title: '2,450+',
      subtitle: 'Happy Customers',
    },
    {
      id: 'average-rating',
      iconKey: 'rating',
      title: '4.8/5',
      subtitle: 'Average Rating',
    },
    {
      id: 'verified-reviews',
      iconKey: 'verified',
      title: 'Verified Reviews',
      subtitle: 'Real feedback from real buyers',
    },
    {
      id: 'trusted-quality',
      iconKey: 'quality',
      title: 'Trusted Quality',
      subtitle: 'Loved for purity & results',
    },
  ],
};
