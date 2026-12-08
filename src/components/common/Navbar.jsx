import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import logoImg from '../../assets/images/logo.png';
import {
  NavCartIcon,
  NavCloseIcon,
  NavMenuIcon,
  NavUserIcon,
} from '../../assets/icons/icons';
import {
  buttonClick,
  mobileMenuPanel,
  navbarReveal,
} from '../../animations/animation';
import { navbarData } from '../../mockData/navbarMockData';

const renderNavItem = (item, isActive, onSelect) => {
  const baseClass = `relative whitespace-nowrap py-1 text-[13.5px] xl:text-[15px] transition-colors ${
    isActive
      ? 'font-medium text-[#B82E5D]'
      : 'font-normal text-[#2B262D] hover:text-[#B82E5D]'
  }`;

  const content = (
    <>
      <span>{item.label}</span>
      {isActive && (
        <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#B82E5D]" />
      )}
    </>
  );

  if (item.path.startsWith('/')) {
    return (
      <Link
        key={item.id}
        to={item.path}
        onClick={() => onSelect(item.id)}
        className={baseClass}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      key={item.id}
      href={item.path}
      onClick={() => onSelect(item.id)}
      className={baseClass}
    >
      {content}
    </a>
  );
};

const Navbar = ({ cartCount = navbarData.initialCartCount }) => {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const userIconRef = useRef(null);
  const cartIconRef = useRef(null);
  const menuIconRef = useRef(null);

  const allLinks = [...navbarData.primaryLinks, ...navbarData.secondaryLinks];

  return (
    <motion.header
      variants={navbarReveal}
      initial="hidden"
      animate="visible"
      className="relative z-30 w-full px-3 pt-3 min-[375px]:px-4 min-[375px]:pt-4 sm:px-6 sm:pt-5 md:px-8 lg:px-10 lg:pt-6 xl:px-12"
    >
      <nav className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-2 rounded-2xl border border-white/80 bg-white/80 px-3 py-2.5 shadow-[0_8px_30px_rgba(184,46,93,0.06)] backdrop-blur-md min-[375px]:px-4 sm:px-6 sm:py-3 lg:px-7 xl:px-8">
        <Link to="/" className="flex min-w-0 shrink items-center">
          <img
            src={logoImg}
            alt={navbarData.logoAlt}
            className="h-3.5 w-auto max-w-full object-contain min-[375px]:h-4 sm:h-5 lg:h-[22px] xl:h-[26px]"
          />
        </Link>

        <div className="hidden items-center lg:flex">
          <div className="flex items-center gap-4 xl:gap-7">
            {navbarData.primaryLinks.map((item) =>
              renderNavItem(item, activeId === item.id, setActiveId),
            )}
          </div>
          <div className="ml-5 flex items-center gap-4 xl:ml-10 xl:gap-7">
            {navbarData.secondaryLinks.map((item) =>
              renderNavItem(item, activeId === item.id, setActiveId),
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 min-[375px]:gap-2 sm:gap-3">
          <motion.button
            type="button"
            aria-label={navbarData.accountAriaLabel}
            {...buttonClick}
            onMouseEnter={() => userIconRef.current?.startAnimation()}
            onMouseLeave={() => userIconRef.current?.stopAnimation()}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E6D6DC] bg-white/85 text-[#2B262D] transition-colors hover:border-[#B82E5D]/40 hover:bg-white hover:text-[#B82E5D] min-[375px]:h-9 min-[375px]:w-9 sm:h-10 sm:w-10"
          >
            <NavUserIcon ref={userIconRef} size={17} />
          </motion.button>

          <motion.button
            type="button"
            aria-label={navbarData.cartAriaLabel}
            {...buttonClick}
            onMouseEnter={() => cartIconRef.current?.startAnimation()}
            onMouseLeave={() => cartIconRef.current?.stopAnimation()}
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E6D6DC] bg-white/85 text-[#2B262D] transition-colors hover:border-[#B82E5D]/40 hover:bg-white hover:text-[#B82E5D] min-[375px]:h-9 min-[375px]:w-9 sm:h-10 sm:w-10"
          >
            <NavCartIcon ref={cartIconRef} size={17} />
            <span className="absolute -top-1 -right-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#B82E5D] px-1 text-[10px] font-semibold text-white sm:h-[19px] sm:min-w-[19px] sm:text-[11px]">
              {cartCount}
            </span>
          </motion.button>

          <button
            type="button"
            aria-label={
              menuOpen
                ? navbarData.menuCloseAriaLabel
                : navbarData.menuOpenAriaLabel
            }
            onClick={() => setMenuOpen((prev) => !prev)}
            onMouseEnter={() => menuIconRef.current?.startAnimation()}
            onMouseLeave={() => menuIconRef.current?.stopAnimation()}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E6D6DC] bg-white/85 text-[#2B262D] transition-colors hover:border-[#B82E5D]/40 hover:text-[#B82E5D] min-[375px]:h-9 min-[375px]:w-9 sm:h-10 sm:w-10 lg:hidden"
          >
            {menuOpen ? (
              <NavCloseIcon ref={menuIconRef} size={17} />
            ) : (
              <NavMenuIcon ref={menuIconRef} size={17} />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full right-3 left-3 z-40 mx-auto mt-2 max-w-[1320px] rounded-2xl border border-white/85 bg-white/95 p-3 shadow-[0_14px_34px_rgba(25,24,32,0.12)] backdrop-blur-md min-[375px]:right-4 min-[375px]:left-4 sm:right-6 sm:left-6 sm:p-4 md:right-8 md:left-8 lg:hidden"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-2">
              {allLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-[14px] transition-colors sm:text-[15px] ${
                    activeId === item.id
                      ? 'bg-[#FDF1F4] font-medium text-[#B82E5D]'
                      : 'text-[#2B262D] hover:bg-[#FDF1F4]/60 hover:text-[#B82E5D]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
