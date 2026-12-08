import { useRef } from 'react';
import { ReviewVerifiedIcon } from '../../../assets/icons/icons';

const ReviewStarSvg = ({ filled }) => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden="true"
    className={`h-4 w-4 ${filled ? 'fill-[#E59819]' : 'fill-[#E5E0E3]'}`}
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118l-3.364-2.444a1 1 0 00-1.175 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.285-3.955a1 1 0 00-.364-1.118L2.07 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z" />
  </svg>
);

const ReviewCard = ({ review }) => {
  const verifiedRef = useRef(null);

  return (
    <article
      onMouseEnter={() => verifiedRef.current?.startAnimation()}
      onMouseLeave={() => verifiedRef.current?.stopAnimation()}
      className="group flex h-full min-w-0 flex-col justify-between rounded-[22px] border border-[#F5D8E3] bg-[#FCEEF3] p-5 shadow-[0_2px_10px_rgba(189,45,92,0.05)] transition-all duration-300 hover:bg-[#FBE6EE] hover:shadow-[0_6px_14px_rgba(189,45,92,0.11)]"
    >
      <div>
        <div className="flex items-center gap-3">
          <img
            src={review.avatar}
            alt={review.name}
            className="h-12 w-12 shrink-0 rounded-full border-2 border-white object-cover object-top shadow-sm"
          />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate font-serif text-[15px] font-bold text-[#191820]">
                {review.name}
              </h3>
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#BD2D5C] text-white">
                <ReviewVerifiedIcon ref={verifiedRef} size={10} />
              </span>
            </div>
            <p className="text-[12px] text-[#6B6370]">{review.badge}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, idx) => (
            <ReviewStarSvg key={idx} filled={idx < review.rating} />
          ))}
        </div>

        <p className="mt-2.5 text-[13px] leading-[1.55] text-[#4A444D]">
          {review.quote}
        </p>
      </div>

      <div className="mt-4 aspect-[307/240] w-full overflow-hidden rounded-xl bg-[#FDF1F4]">
        <img
          src={review.productImage}
          alt={review.productAlt}
          className="h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </article>
  );
};

export default ReviewCard;
