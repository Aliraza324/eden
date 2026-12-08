import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_BADGE_ICONS } from '../../../assets/icons/icons';

const TrustBadge = ({ badge }) => {
  const iconRef = useRef(null);
  const IconComponent = FOOTER_BADGE_ICONS[badge.iconKey];

  return (
    <div
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
      className="group flex cursor-default items-center gap-2 text-[12.5px] text-[#3B363E]"
    >
      <span className="flex shrink-0 items-center text-[#BD2D5C]">
        {IconComponent && <IconComponent ref={iconRef} size={20} />}
      </span>
      <span className="transition-colors group-hover:text-[#BD2D5C]">
        {badge.label}
      </span>
    </div>
  );
};

const FooterBottomBar = ({ copyright, trustBadges, legalLinks }) => {
  return (
    <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#ECD4DD] pt-6 text-center lg:mt-12 lg:flex-row lg:gap-4 lg:text-left">
      <p className="text-[12.5px] text-[#4A444D]">{copyright}</p>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
        {trustBadges.map((badge) => (
          <TrustBadge key={badge.id} badge={badge} />
        ))}
      </div>

      <div className="flex items-center gap-3 text-[12.5px] text-[#4A444D]">
        {legalLinks.map((link, idx) => (
          <div key={link.id} className="flex items-center gap-3">
            {idx > 0 && (
              <span aria-hidden="true" className="h-3.5 w-px bg-[#DFC5CE]" />
            )}
            <Link
              to={link.to}
              className="transition-colors hover:text-[#BD2D5C]"
            >
              {link.label}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterBottomBar;
