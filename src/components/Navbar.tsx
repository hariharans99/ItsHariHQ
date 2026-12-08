import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Radio, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import { YouTubeIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';
import type { LiveStatusData } from '../types/content';

interface NavbarProps {
  liveStatus: LiveStatusData;
}

export const Navbar: React.FC<NavbarProps> = ({ liveStatus }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#06060b]/85 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#06060b]/85 to-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          aria-label="TN29LIVE Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg"
        >
          <BrandLogo size="sm" animated />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-6 lg:flex">
          {siteConfig.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-heading relative text-sm font-semibold tracking-wider text-slate-300 uppercase transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-blue-400 after:to-purple-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#live"
            className={`font-mono-hud inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-colors ${
              liveStatus.isLive
                ? 'border-red-500/50 bg-red-500/15 text-red-300 hover:bg-red-500/25'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-purple-400/40 hover:text-white'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.isLive
                  ? 'bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]'
                  : 'bg-slate-400'
              }`}
            />
            {liveStatus.isLive ? 'LIVE NOW' : 'STREAM HUB'}
          </a>

          <MagneticButton
            href={siteConfig.brand.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(168,85,247,0.4)] hover:brightness-110 transition-all"
          >
            <YouTubeIcon className="h-4 w-4" />
            Subscribe
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden hover:border-purple-400/50"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#080912]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 sm:px-6">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="font-heading rounded-lg px-3 py-2 text-base font-semibold tracking-wider text-slate-200 uppercase hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
                <a
                  href="#live"
                  onClick={handleNavClick}
                  className="font-mono-hud inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs tracking-wider text-slate-200 uppercase"
                >
                  <Radio
                    className={`h-4 w-4 ${
                      liveStatus.isLive ? 'text-red-500 animate-pulse' : 'text-blue-400'
                    }`}
                  />
                  {liveStatus.isLive ? 'LIVE BROADCAST ACTIVE' : 'LIVE STREAM STATUS & SCHEDULE'}
                </a>
                <a
                  href={siteConfig.brand.subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 px-4 py-3 text-sm font-bold tracking-wider text-white uppercase"
                >
                  <YouTubeIcon className="h-4 w-4" />
                  Subscribe on YouTube
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
