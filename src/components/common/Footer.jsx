import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FOOTER_SOCIAL_ICONS } from '../../assets/icons/icons';
import {
  buttonClick,
  defaultViewport,
  staggerContainer,
  staggerItem,
} from '../../animations/animation';
import { footerData } from '../../mockData/footerMockData';
import FooterBottomBar from './footer/FooterBottomBar';
import FooterNewsletter from './footer/FooterNewsletter';

const SocialButton = ({ item }) => {
  const iconRef = useRef(null);
  const IconComponent = FOOTER_SOCIAL_ICONS[item.iconKey];

  return (
    <motion.div
      {...buttonClick}
      onMouseEnter={() => iconRef.current?.startAnimation()}
      onMouseLeave={() => iconRef.current?.stopAnimation()}
    >
      <Link
        to={item.to}
        aria-label={item.label}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FBE5ED] text-[#BD2D5C] transition-colors hover:bg-[#BD2D5C] hover:text-white"
      >
        {IconComponent && <IconComponent ref={iconRef} size={17} />}
      </Link>
    </motion.div>
  );
};

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-[#FDF1F4] px-4 pt-12 pb-7 min-[375px]:px-5 sm:px-6 sm:pt-14 md:px-8 lg:px-10 lg:pt-16 xl:px-12">
      <img
        src={footerData.backgroundImage}
        alt={footerData.backgroundAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="relative z-10 mx-auto max-w-[1320px]"
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* Brand Column */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-3 lg:items-start lg:pr-6 lg:text-left"
          >
            <Link to="/" className="inline-flex items-center">
              <img
                src={footerData.logo}
                alt={footerData.logoAlt}
                className="h-5 w-auto object-contain sm:h-6"
              />
            </Link>

            <p className="mt-3 text-[13px] text-[#4A444D]">
              {footerData.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              {footerData.socials.map((item) => (
                <SocialButton key={item.id} item={item} />
              ))}
            </div>
          </motion.div>

          {/* Navigation Columns */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-2 gap-6 min-[440px]:grid-cols-3 sm:col-span-2 lg:col-span-5 lg:grid-cols-3 lg:gap-0"
          >
            {footerData.columns.map((column) => (
              <div
                key={column.id}
                className="lg:border-l lg:border-[#ECD4DD] lg:px-6"
              >
                <h3 className="font-serif text-[18px] font-bold text-[#191820]">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[13.5px] text-[#4A444D] transition-colors hover:text-[#BD2D5C]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          {/* Newsletter Column */}
          <div className="sm:col-span-2 lg:col-span-4 lg:border-l lg:border-[#ECD4DD] lg:pl-7">
            <FooterNewsletter newsletter={footerData.newsletter} />
          </div>
        </div>

        <FooterBottomBar
          copyright={footerData.copyright}
          trustBadges={footerData.trustBadges}
          legalLinks={footerData.legalLinks}
        />
      </motion.div>
    </footer>
  );
};

export default Footer;
