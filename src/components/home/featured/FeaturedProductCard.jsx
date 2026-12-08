import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  FeatureHeartIcon,
  FeatureLeafIcon,
  ShopCartIcon,
} from '../../../assets/icons/icons';
import { buttonClick, staggerItem } from '../../../animations/animation';
import { featuredProductsData } from '../../../mockData/featuredProductsMockData';

const FeaturedStarSvg = ({ filled }) => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden="true"
    className={`h-3.5 w-3.5 ${
      filled ? 'fill-[#E59819] text-[#E59819]' : 'fill-[#E5E0E3] text-[#E5E0E3]'
    }`}
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118l-3.364-2.444a1 1 0 00-1.175 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.285-3.955a1 1 0 00-.364-1.118L2.07 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
  </svg>
);

const FeaturedProductCard = ({ product }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const leafIconRef = useRef(null);
  const heartIconRef = useRef(null);
  const cartIconRef = useRef(null);

  const handleAddToCart = () => {
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      variants={staggerItem}
      onMouseEnter={() => leafIconRef.current?.startAnimation()}
      onMouseLeave={() => leafIconRef.current?.stopAnimation()}
      className="group flex h-full min-w-0 flex-col rounded-[22px] border border-[#F5DCE5] bg-[#FDF2F5] shadow-[0_6px_20px_rgba(189,45,92,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(189,45,92,0.12)]"
    >
      <div className="relative aspect-[307/240] w-full overflow-hidden rounded-t-[22px] bg-[#FCEEF3]">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
        />

        <motion.button
          type="button"
          aria-label={featuredProductsData.wishlistAriaLabel}
          aria-pressed={wishlisted}
          {...buttonClick}
          onClick={() => setWishlisted((prev) => !prev)}
          onMouseEnter={() => heartIconRef.current?.startAnimation()}
          onMouseLeave={() => heartIconRef.current?.stopAnimation()}
          className={`absolute top-2.5 right-2.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F1DFE6] shadow-sm transition-colors sm:h-10 sm:w-10 ${
            wishlisted
              ? 'bg-[#BD2D5C] text-white'
              : 'bg-white text-[#BD2D5C] hover:bg-[#FDF2F5]'
          }`}
        >
          <FeatureHeartIcon ref={heartIconRef} size={17} />
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col items-start px-4 pt-4 pb-5 text-left sm:px-5 sm:pb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9E1EA] px-3 py-1 text-[11.5px] font-medium text-[#B82E5D]">
          <FeatureLeafIcon ref={leafIconRef} size={13} />
          <span>{product.category}</span>
        </span>

        <h3 className="mt-2.5 font-serif text-[18px] leading-snug font-bold text-[#191820] sm:text-[19px]">
          {product.title}
        </h3>

        <p className="mt-1.5 flex-1 text-[12.5px] leading-[1.5] text-[#4E4852] sm:text-[13px]">
          {product.description}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }, (_, idx) => (
              <FeaturedStarSvg key={idx} filled={idx < product.rating} />
            ))}
          </div>
          <span className="text-[12px] text-[#554F59]">
            {product.reviewLabel}
          </span>
        </div>

        <p className="mt-2.5 text-[19px] font-bold tracking-tight text-[#BD2D5C] sm:text-[20px]">
          {product.price}
        </p>

        <motion.button
          type="button"
          {...buttonClick}
          onClick={handleAddToCart}
          onMouseEnter={() => cartIconRef.current?.startAnimation()}
          onMouseLeave={() => cartIconRef.current?.stopAnimation()}
          className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#BD2D5C] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-[0_6px_16px_rgba(189,45,92,0.22)] transition-colors hover:bg-[#A6244E]"
        >
          <ShopCartIcon ref={cartIconRef} size={16} />
          <span>
            {justAdded
              ? featuredProductsData.addedLabel
              : featuredProductsData.addToCartLabel}
          </span>
        </motion.button>
      </div>
    </motion.article>
  );
};

export default FeaturedProductCard;
