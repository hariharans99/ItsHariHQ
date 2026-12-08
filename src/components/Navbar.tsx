import React, { useEffect, useRef, useState } from 'react';
import { Menu, Radio, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { YouTubeIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';
import { getModalFocusables } from '../hooks/useModalFocusTrap';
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
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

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

      const thresholdY = Math.max(140, Math.round(window.innerHeight * 0.28));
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
        () => updateScrollState(),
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
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (headerRef.current?.closest('[inert]')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        menuBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && headerRef.current) {
        const focusables = getModalFocusables(headerRef.current);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !headerRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !headerRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const header = headerRef.current;
      if (!header || header.closest('[inert]')) return;
      const target = e.target;
      if (target instanceof Node && !header.contains(target)) {
        const focusables = getModalFocusables(header);
        (menuBtnRef.current ?? focusables[0])?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocusIn);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (href?: string) => {
    if (
      href &&
      TRACKED_SECTIONS.includes(href as (typeof TRACKED_SECTIONS)[number])
    ) {
      setActiveSection(href);
    }
    setMobileOpen(false);
  };

  const isLiveActive = activeSection === '#live';

  return (
    <>
      {mobileOpen && (
        <div
          data-testid="mobile-nav-backdrop"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="modal-backdrop-enter fixed inset-0 z-40 cursor-pointer touch-none bg-[#070708]/80 backdrop-blur-md lg:hidden"
        />
      )}
      <header
        ref={headerRef}
        className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          mobileOpen
            ? `border-b border-[#D4AF37]/20 bg-[#070708]/96 ${
                scrolled ? 'pt-3 lg:py-3' : 'pt-4 lg:py-4'
              } pb-0 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.85)] lg:border-white/[0.08] lg:bg-[#070708]/92`
            : scrolled
            ? 'border-b border-white/[0.08] bg-[#070708]/92 py-3 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-b from-[#070708]/90 to-transparent py-4'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 ${
            mobileOpen ? (scrolled ? 'pb-3 lg:pb-0' : 'pb-4 lg:pb-0') : ''
          }`}
        >
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          aria-label="HARI HQ Home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 text-[15px] font-medium whitespace-nowrap transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#F7E29C] after:transition-all after:duration-200 ${
                    isActive
                      ? 'text-[#F7E29C] after:w-full'
                      : 'text-zinc-300 hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#live"
            onClick={() => handleNavClick('#live')}
            aria-current={isLiveActive ? 'location' : undefined}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              liveStatus.isLive
                ? isLiveActive
                  ? 'border-red-400 bg-red-500/20 text-white'
                  : 'border-red-500/50 bg-red-500/12 text-red-200 hover:bg-red-500/20'
                : isLiveActive
                ? 'border-[#F7E29C]/60 bg-[#D4AF37]/15 text-[#F7E29C]'
                : 'border-white/10 bg-white/[0.03] text-zinc-200 hover:border-[#D4AF37]/45 hover:text-[#F7E29C]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.isLive
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-[#D4AF37]'
              }`}
            />
            {liveStatus.isLive ? 'Live now' : 'Live'}
          </a>

          <a
            href={siteConfig.brand.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-foil inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>Subscribe</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#F7E29C] lg:hidden hover:border-[#D4AF37]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E29C] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100dvh-5.5rem)] overscroll-contain overflow-y-auto border-t border-white/[0.08] bg-[#0b0b0e]/98 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6">
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D4AF37]/12 text-[#F7E29C]'
                      : 'text-zinc-200 hover:bg-white/[0.04] hover:text-white'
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

            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
              <a
                href="#live"
                onClick={() => handleNavClick('#live')}
                aria-current={isLiveActive ? 'location' : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[15px] font-medium text-zinc-200 hover:border-[#D4AF37]/50 hover:text-[#F7E29C]"
              >
                <Radio
                  className={`h-4 w-4 ${
                    liveStatus.isLive ? 'text-red-500 animate-pulse' : 'text-[#D4AF37]'
                  }`}
                />
                {liveStatus.isLive ? 'Watch live stream' : 'Live & replays'}
              </a>
              <a
                href={siteConfig.brand.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-gold-foil inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-[15px] font-semibold"
              >
                <YouTubeIcon className="h-4 w-4" />
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>
      )}
      </header>
    </>
  );
};
