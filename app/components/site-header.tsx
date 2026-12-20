'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navigationItems } from '../lib/site-data';
import SiteLogo from './site-logo';

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const items = navigationItems;
  const isHome = pathname === '/';
  const overHero = isHome && !isScrolled && !isMenuOpen;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          overHero
            ? 'border-white/10 bg-transparent'
            : 'border-[#efefef] bg-[rgba(255,255,255,0.94)] shadow-[0_6px_24px_rgba(11,31,63,0.06)] backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:h-[76px] lg:px-10">
          <SiteLogo href="/" priority variant="compact" tone={overHero ? 'light' : 'dark'} />

          <div className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-6">
            <nav
              className={`hidden items-center gap-4 text-[0.9rem] font-medium transition-colors duration-300 lg:flex xl:gap-6 xl:text-[0.95rem] ${
                overHero ? 'text-white/75' : 'text-[#4f5b6d]'
              }`}
            >
              {items.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition ${
                      overHero
                        ? `hover:text-white ${isActive ? 'text-white' : ''}`
                        : `hover:text-[#1c3767] ${isActive ? 'text-[#1c3767]' : ''}`
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              className={`hidden items-center justify-center rounded-full px-5 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition duration-300 xl:inline-flex ${
                overHero ? 'bg-white text-[#0b1f3f] hover:bg-[#dfe4ec]' : 'bg-[#0b1f3f] text-white hover:bg-[#1c3767]'
              }`}
            >
              Schedule Consultation
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${
              overHero
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                : 'border-[#e5e5e5] bg-white text-[#4f5b6d] hover:border-[#0b1f3f] hover:text-[#1c3767]'
            }`}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M4 6.75h16v1.5H4v-1.5Zm0 4.5h16v1.5H4v-1.5Zm0 4.5h16v1.5H4v-1.5Z" />
            </svg>
          </button>
        </div>
      </header>
      {isHome ? null : <div aria-hidden="true" className="h-[68px] lg:h-[76px]" />}

      <div
        className={`fixed inset-0 z-40 bg-[#0e1a30]/25 transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[22rem] flex-col bg-white px-6 py-6 text-[#14223b] shadow-[0_0_50px_rgba(15,23,42,0.08)] transition-transform duration-300 lg:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#efefef] pb-5">
          <SiteLogo href="/" variant="compact" />
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5e5e5] text-[#5f6b7d] transition hover:border-[#0b1f3f] hover:text-[#1c3767]"
            aria-label="Close navigation menu"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="m6.4 5.34 5.6 5.6 5.6-5.6 1.06 1.06-5.6 5.6 5.6 5.6-1.06 1.06-5.6-5.6-5.6 5.6-1.06-1.06 5.6-5.6-5.6-5.6L6.4 5.34Z" />
            </svg>
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-2">
          {items.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-[#f2f2f2] py-4 text-base font-medium transition hover:text-[#1c3767] ${
                  isActive ? 'text-[#1c3767]' : 'text-[#3b475a]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="site-button-primary mt-8"
        >
          Schedule Consultation
        </Link>
      </aside>
    </>
  );
}
