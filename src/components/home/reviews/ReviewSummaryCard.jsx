import { motion } from 'motion/react';
import { defaultViewport, staggerItem } from '../../../animations/animation';

const SummaryStarSvg = ({ state }) => {
  const starPath =
    'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.364 2.444a1 1 0 00-.364 1.118l1.286 3.955c.3.921-.755 1.688-1.54 1.118l-3.364-2.444a1 1 0 00-1.175 0l-3.364 2.444c-.784.57-1.838-.197-1.539-1.118l1.285-3.955a1 1 0 00-.364-1.118L2.07 9.382c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.955z';

  if (state === 'half') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
        <defs>
          <linearGradient id="halfStarGrad">
            <stop offset="50%" stopColor="#E59819" />
            <stop offset="50%" stopColor="#E5E0E3" />
          </linearGradient>
        </defs>
        <path fill="url(#halfStarGrad)" d={starPath} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-5 w-5 ${
        state === 'full' ? 'fill-[#E59819]' : 'fill-[#E5E0E3]'
      }`}
    >
      <path d={starPath} />
    </svg>
  );
};

const ReviewSummaryCard = ({ summary }) => {
  return (
    <motion.aside
      variants={staggerItem}
      className="flex w-full shrink-0 flex-col items-center justify-center rounded-[22px] border border-[#F5D8E3] bg-[#FCEEF3] px-5 py-7 text-center shadow-[0_6px_22px_rgba(189,45,92,0.07)] sm:px-6 lg:w-[270px] xl:w-[290px]"
    >
      <div className="font-serif leading-none font-bold tracking-tight">
        <span className="text-[46px] text-[#BD2D5C] sm:text-[52px]">
          {summary.score}
        </span>
        <span className="text-[36px] text-[#191820] sm:text-[40px]">
          {summary.maxScore}
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-center gap-1">
        {Array.from({ length: 5 }, (_, idx) => {
          const state =
            idx + 1 <= Math.floor(summary.ratingValue)
              ? 'full'
              : idx < summary.ratingValue
                ? 'half'
                : 'empty';
          return <SummaryStarSvg key={idx} state={state} />;
        })}
      </div>

      <p className="mt-2.5 text-[12.5px] text-[#554F59]">{summary.caption}</p>

      <span aria-hidden="true" className="my-4 h-px w-10 bg-[#E6C8D3]" />

      <div className="w-full space-y-2.5">
        {summary.breakdown.map((row) => (
          <div
            key={row.stars}
            className="flex items-center gap-2.5 text-[12px] text-[#3B363E]"
          >
            <span className="flex w-7 shrink-0 items-center justify-end gap-0.5 font-medium">
              <span>{row.stars}</span>
              <span className="text-[#191820]">★</span>
            </span>

            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F4DCE4]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${row.percent}%` }}
                viewport={defaultViewport}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-[#BD2D5C]"
              />
            </div>

            <span className="w-8 shrink-0 text-right text-[12px] font-medium text-[#554F59]">
              {row.percent}%
            </span>
          </div>
        ))}
      </div>
    </motion.aside>
  );
};

export default ReviewSummaryCard;
