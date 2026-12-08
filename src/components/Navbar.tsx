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

const TRACKED_SECTIONS = [
  '#home',
  '#about',
  '#games',
  '#videos',
  '#live',
  '#community',
] as const;

export const Navbar: React.FC<NavbarProps> = ({ liveStatus }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      if (scrollY <= 40) {
        setActiveSection('#home');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection('#community');
        return;
      }

      const thresholdY = Math.max(140, Math.round(window.innerHeight * 0.25));
      let current = '#home';
      for (const selector of TRACKED_SECTIONS) {
        const el = document.querySelector(selector);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          current = selector;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScrollState();
      });
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        () => {
          updateScrollState();
        },
        {
          rootMargin: '-20% 0px -60% 0px',
          threshold: [0, 0.25, 0.5],
        },
      );

      for (const selector of TRACKED_SECTIONS) {
        const el = document.querySelector(selector);
        if (el) observer.observe(el);
      }
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleNavClick = (href?: string) => {
    if (href && TRACKED_SECTIONS.includes(href as (typeof TRACKED_SECTIONS)[number])) {
      setActiveSection(href);
    }
    setMobileOpen(false);
  };

  const isLiveActive = activeSection === '#live';

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/20 bg-[#050505]/88 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.75)]'
          : 'bg-gradient-to-b from-[#050505]/90 to-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          aria-label="HARI HQ Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
        >
          <BrandLogo size="sm" animated />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-heading relative py-1 text-sm font-semibold tracking-wider uppercase transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-[#D4AF37] after:to-[#F7E29C] after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-[#F7E29C] after:w-full after:opacity-100'
                      : 'text-zinc-300 hover:text-[#F7E29C] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="hidden items-center gap-3.5 lg:flex">
          <a
            href="#live"
            onClick={() => handleNavClick('#live')}
            aria-current={isLiveActive ? 'location' : undefined}
            className={`font-mono-hud inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
              liveStatus.isLive
                ? isLiveActive
                  ? 'border-red-400 bg-red-500/25 text-white shadow-[0_0_18px_rgba(239,68,68,0.35)]'
                  : 'border-red-500/50 bg-red-500/15 text-red-200 hover:bg-red-500/25'
                : isLiveActive
                ? 'border-[#F7E29C]/75 bg-[#D4AF37]/20 text-[#F7E29C] shadow-[0_0_18px_rgba(212,175,55,0.22)]'
                : 'border-[#D4AF37]/25 bg-[#D4AF37]/8 text-[#F7E29C] hover:border-[#F7E29C]/60 hover:bg-[#D4AF37]/15'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.isLive
                  ? 'bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]'
                  : 'bg-[#D4AF37]'
              }`}
            />
            {liveStatus.isLive ? 'LIVE NOW' : 'STREAM HUB'}
          </a>

          <MagneticButton
            href={siteConfig.brand.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-foil font-heading gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-wider uppercase"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-white/5 text-[#F7E29C] lg:hidden hover:border-[#F7E29C]/60"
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
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#080809]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:px-6">
              {siteConfig.navigation.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-heading flex items-center justify-between rounded-lg border-l-2 px-3.5 py-2.5 text-base font-semibold tracking-wider uppercase transition-colors ${
                      isActive
                        ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#F7E29C]'
                        : 'border-transparent text-zinc-200 hover:bg-[#D4AF37]/10 hover:text-[#F7E29C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#F7E29C]"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 flex flex-col gap-3 border-t border-[#D4AF37]/20 pt-4">
                <a
                  href="#live"
                  onClick={() => handleNavClick('#live')}
                  aria-current={isLiveActive ? 'location' : undefined}
                  className={`font-mono-hud inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs tracking-wider uppercase transition-colors ${
                    isLiveActive
                      ? 'border-[#F7E29C]/75 bg-[#D4AF37]/20 text-[#F7E29C]'
                      : 'border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F7E29C] hover:border-[#F7E29C]/60'
                  }`}
                >
                  <Radio
                    className={`h-4 w-4 ${
                      liveStatus.isLive ? 'text-red-500 animate-pulse' : 'text-[#D4AF37]'
                    }`}
                  />
                  {liveStatus.isLive ? 'LIVE BROADCAST ACTIVE' : 'LIVE STREAM & SCHEDULE'}
                </a>
                <a
                  href={siteConfig.brand.subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-foil font-heading inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold tracking-wider uppercase"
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
