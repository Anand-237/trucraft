import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';
import { MagneticButton } from '../common/MagneticButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const isTransparentHero = isHome && !scrolled && !mobileOpen;

  return (
    <motion.header
      initial={prefersReduced ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isTransparentHero
          ? 'bg-gradient-to-b from-white/92 via-white/80 to-white/0 backdrop-blur-[4px] py-3 sm:py-4'
          : 'bg-white/95 backdrop-blur-xl border-b border-[#8CCCEB]/45 shadow-[0_6px_24px_rgba(23,23,23,0.05)] py-2.5 sm:py-3'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <Link
          to="/"
          aria-label="TRUCRAFT INTERIOR PRIVATE LIMITED Home"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 items-center gap-2 sm:gap-3.5 lg:shrink-0 rounded-xl py-0.5 transition-transform duration-300 ease-out hover:scale-[1.01] focus-visible:outline-[#171717]"
        >
          <BrandLogo size="sm" className="h-8 sm:h-10 lg:h-10 xl:h-12 transition-all duration-300" />
          <span
            className="hidden h-7 sm:h-8 w-px shrink-0 bg-[#8CCCEB]/60 sm:inline-block"
            aria-hidden="true"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-[family-name:var(--font-display)] text-[11px] font-extrabold tracking-[0.04em] text-[#171717] sm:text-sm lg:text-[13px] xl:text-base 2xl:text-[17px] sm:whitespace-nowrap">
              TRUCRAFT INTERIOR
            </span>
            <span className="mt-0.5 truncate font-[family-name:var(--font-display)] text-[9px] font-bold tracking-[0.12em] text-[#171717]/85 sm:text-[11px] lg:text-[10.5px] xl:text-xs sm:whitespace-nowrap">
              PRIVATE LIMITED
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <LayoutGroup id="navbar-desktop-nav">
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex flex-1 items-center justify-center gap-1 xl:gap-3 2xl:gap-5"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onMouseEnter={() => setHoveredPath(item.to)}
                onFocus={() => setHoveredPath(item.to)}
                onBlur={() => setHoveredPath(null)}
                className={({ isActive }) =>
                  `relative rounded-full px-3 py-2 text-[13px] xl:px-5 xl:py-2.5 xl:text-base 2xl:px-6 2xl:text-[17px] font-medium tracking-tight transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-[#171717] font-semibold'
                      : 'text-[#171717]/75 hover:text-[#171717]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{item.label}</span>
                    {hoveredPath === item.to && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 z-0 rounded-full bg-[#DFF2FC]/85"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 30 }
                        }
                        className="absolute inset-0 z-0 rounded-full bg-[#BFE5FA] border border-[#8CCCEB] shadow-[0_2px_10px_rgba(140,204,235,0.35)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </LayoutGroup>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden md:block">
            <MagneticButton to="/quote" variant="primary" className="!px-4 !py-2 !text-xs lg:!px-5 lg:!py-2.5 lg:!text-sm xl:!px-6 xl:!py-3 xl:!text-base whitespace-nowrap">
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 xl:h-4.5 xl:w-4.5" aria-hidden="true" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#8CCCEB] bg-white text-[#171717] shadow-xs transition-all duration-200 hover:bg-[#DFF2FC] active:scale-95 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close-icon"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: -90, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.75 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: 90, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.75 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#8CCCEB]/45 bg-white/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex w-full flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#BFE5FA] text-[#171717] font-semibold'
                          : 'text-[#171717] hover:bg-[#EFF8FD]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-3 pt-3 border-t border-[#8CCCEB]/45">
                <MagneticButton
                  to="/quote"
                  variant="primary"
                  onClick={() => setMobileOpen(false)}
                  className="w-full justify-center"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
