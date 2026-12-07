import React, {useEffect, useRef, useState} from 'react';
import {ChevronDown, Globe, Menu, Moon, Sun, X} from 'lucide-react';
import {useAppContext} from '../context/AppContext.tsx';
import type {AppRoute} from '../types/research.ts';
import {buildRouteHref} from '../utils/routing.ts';

interface LayoutProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  children: React.ReactNode;
}

export function Layout({currentRoute, onNavigate, children}: LayoutProps) {
  const {language, toggleLanguage, theme, toggleTheme, cms, t} = useAppContext();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isAr = language === 'ar';

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (route: AppRoute, hash?: string) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const visibleChapters = cms.chapters.filter((ch) => !ch.hidden);
  const isChapterRoute = currentRoute.startsWith('/chapter/');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141416] dark:bg-[#111113] dark:text-[#F4F4F5] transition-colors duration-150">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FFFFFF]/95 backdrop-blur-xs dark:border-[#2D2D32] dark:bg-[#18181B]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 lg:gap-8 px-4 py-3 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={buildRouteHref('/')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#141416] dark:text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141416] dark:focus-visible:outline-[#F4F4F5]"
            dir="ltr"
          >
            {cms.brandName}
          </a>

          {/* Zone 2: 4 Single-Line Top Navigation Links */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]"
          >
            <a
              href={buildRouteHref('/')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#141416] dark:hover:text-[#FFFFFF] ${
                currentRoute === '/'
                  ? 'text-[#141416] dark:text-[#FFFFFF] font-semibold border-b border-[#141416] dark:border-[#FFFFFF]'
                  : ''
              }`}
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </a>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#141416] dark:hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141416] dark:focus-visible:outline-[#F4F4F5] ${
                  isChapterRoute
                    ? 'text-[#141416] dark:text-[#FFFFFF] font-semibold border-b border-[#141416] dark:border-[#FFFFFF]'
                    : ''
                }`}
              >
                <span>{isAr ? 'الفصول' : 'Chapters'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  aria-label={isAr ? 'فهرس الفصول البحثية' : 'Research Chapters'}
                  className={`absolute ${isAr ? 'right-0' : 'left-0'} mt-2 w-80 border border-[#E4E4E7] bg-[#FFFFFF] py-2 shadow-sm dark:border-[#2D2D32] dark:bg-[#18181B]`}
                >
                  <div className="border-b border-[#E4E4E7] px-4 py-2 text-xs font-semibold text-[#52525B] dark:border-[#2D2D32] dark:text-[#A1A1AA]">
                    {isAr ? 'فصول البحث العلمي' : 'Research Study Chapters'}
                  </div>
                  {visibleChapters.map((chapter) => {
                    const active = currentRoute === chapter.route;
                    return (
                      <a
                        key={chapter.id}
                        role="menuitem"
                        href={buildRouteHref(chapter.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(chapter.route);
                        }}
                        className={`block px-4 py-2.5 transition-colors hover:bg-[#F2F2F3] dark:hover:bg-[#222226] ${
                          active
                            ? 'bg-[#F2F2F3] text-[#141416] dark:bg-[#222226] dark:text-[#FFFFFF]'
                            : 'text-[#141416] dark:text-[#F4F4F5]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF] tabular-nums">
                            {isAr ? `الفصل ${chapter.id}` : `Chapter 0${chapter.id}`}
                          </span>
                          <span className="text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                            {t(chapter.shortLabel)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-snug text-[#52525B] dark:text-[#A1A1AA] line-clamp-2">
                          {t(chapter.title)}
                        </p>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href={buildRouteHref('/team')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/team');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#141416] dark:hover:text-[#FFFFFF] ${
                currentRoute === '/team'
                  ? 'text-[#141416] dark:text-[#FFFFFF] font-semibold border-b border-[#141416] dark:border-[#FFFFFF]'
                  : ''
              }`}
            >
              {isAr ? 'فريق البحث' : 'Research Team'}
            </a>

            <a
              href={buildRouteHref('/references')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/references');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#141416] dark:hover:text-[#FFFFFF] ${
                currentRoute === '/references'
                  ? 'text-[#141416] dark:text-[#FFFFFF] font-semibold border-b border-[#141416] dark:border-[#FFFFFF]'
                  : ''
              }`}
            >
              {isAr ? 'المراجع' : 'References'}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/chapter/3', 'survey-section')}
              className="hidden sm:inline-flex items-center justify-center bg-[#141416] px-4 py-2 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2D2D32] dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416] dark:focus-visible:outline-[#F4F4F5]"
            >
              {isAr ? 'الاستطلاع الميداني' : 'Field Survey'}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center border border-[#E4E4E7] bg-[#FAFAFA] min-h-[44px] min-w-[44px] text-[#141416] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E4E4E7] bg-[#FFFFFF] px-4 py-4 md:hidden dark:border-[#2D2D32] dark:bg-[#18181B]">
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleLinkClick('/')}
                className={`w-full py-2.5 px-3 text-start text-sm font-medium min-h-[44px] ${
                  currentRoute === '/'
                    ? 'bg-[#F2F2F3] text-[#141416] font-semibold dark:bg-[#222226] dark:text-[#FFFFFF]'
                    : 'text-[#141416] dark:text-[#F4F4F5]'
                }`}
              >
                {isAr ? 'الصفحة الرئيسية' : 'Home'}
              </button>
              <div className="my-1 border-t border-[#E4E4E7] pt-2 text-xs font-semibold text-[#52525B] px-3 dark:border-[#2D2D32] dark:text-[#A1A1AA]">
                {isAr ? 'فصول البحث' : 'Chapters'}
              </div>
              {visibleChapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleLinkClick(chapter.route)}
                  className={`w-full py-2.5 px-3 text-start text-sm min-h-[44px] ${
                    currentRoute === chapter.route
                      ? 'bg-[#F2F2F3] text-[#141416] font-semibold dark:bg-[#222226] dark:text-[#FFFFFF]'
                      : 'text-[#141416] dark:text-[#F4F4F5]'
                  }`}
                >
                  {isAr ? `الفصل ${chapter.id}: ` : `Chapter ${chapter.id}: `}
                  {t(chapter.shortLabel)}
                </button>
              ))}
              <div className="my-1 border-t border-[#E4E4E7] pt-2 dark:border-[#2D2D32]" />
              <button
                type="button"
                onClick={() => handleLinkClick('/team')}
                className={`w-full py-2.5 px-3 text-start text-sm font-medium min-h-[44px] ${
                  currentRoute === '/team'
                    ? 'bg-[#F2F2F3] text-[#141416] font-semibold dark:bg-[#222226] dark:text-[#FFFFFF]'
                    : 'text-[#141416] dark:text-[#F4F4F5]'
                }`}
              >
                {isAr ? 'فريق البحث العلمي' : 'Research Team'}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/references')}
                className={`w-full py-2.5 px-3 text-start text-sm font-medium min-h-[44px] ${
                  currentRoute === '/references'
                    ? 'bg-[#F2F2F3] text-[#141416] font-semibold dark:bg-[#222226] dark:text-[#FFFFFF]'
                    : 'text-[#141416] dark:text-[#F4F4F5]'
                }`}
              >
                {isAr ? 'المراجع العلمية' : 'Scientific References'}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('/chapter/3', 'survey-section')}
                className="mt-2 w-full bg-[#141416] px-4 py-3 text-center text-sm font-semibold text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                {isAr ? 'الانتقال إلى الاستطلاع الميداني' : 'Go to Field Survey'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Utility Strip: Quick Chapter Navigation + Language & Theme Controls */}
      <div className="border-b border-[#E4E4E7] bg-[#F2F2F3]/80 dark:border-[#2D2D32] dark:bg-[#18181B]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 text-xs">
            <span className="hidden sm:inline text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap shrink-0 me-1.5">
              {isAr ? 'الفصول:' : 'Chapters:'}
            </span>
            {visibleChapters.map((ch) => {
              const active = currentRoute === ch.route;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleLinkClick(ch.route)}
                  className={`px-2.5 py-1.5 sm:py-1 whitespace-nowrap shrink-0 font-medium transition-colors ${
                    active
                      ? 'bg-[#141416] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                      : 'text-[#52525B] hover:bg-[#E4E4E7]/70 hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:bg-[#222226] dark:hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="sm:hidden">{isAr ? `ف${ch.id}` : `Ch.${ch.id}`}</span>
                  <span className="hidden sm:inline">{isAr ? `الفصل ${ch.id}` : `Chapter ${ch.id}`}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
              aria-label="Switch language between English and Arabic"
            >
              <Globe className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5] dark:hover:bg-[#2D2D32]"
              aria-label="Toggle dark and light mode"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#141416]" />
                  <span className="hidden sm:inline">{isAr ? 'الوضع الداكن' : 'Dark'}</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F4F4F5]" />
                  <span className="hidden sm:inline">{isAr ? 'الوضع الفاتح' : 'Light'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Clean Academic Footer */}
      <footer className="border-t border-[#E4E4E7] bg-[#F2F2F3] py-10 text-sm text-[#52525B] dark:border-[#2D2D32] dark:bg-[#18181B] dark:text-[#A1A1AA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]" dir="ltr">
                {cms.brandName}
              </p>
              <p className="mt-2 text-xs leading-relaxed">{t(cms.officialTitle)}.</p>
              <p className="mt-1.5 text-xs">
                {t(cms.courseContext)} · {t(cms.ministryContext)}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'صفحات الفصول' : 'Chapter Pages'}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {visibleChapters.map((ch) => (
                  <li key={ch.id}>
                    <a
                      href={buildRouteHref(ch.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(ch.route);
                      }}
                      className="hover:text-[#141416] dark:hover:text-[#FFFFFF] hover:underline"
                    >
                      {isAr ? `الفصل ${ch.id}` : `Chapter ${ch.id}`}: {t(ch.shortLabel)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'أقسام الموقع' : 'Study Sections'}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                <li>
                  <a
                    href={buildRouteHref('/')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/');
                    }}
                    className="hover:text-[#141416] dark:hover:text-[#FFFFFF] hover:underline"
                  >
                    {isAr ? 'الصفحة الرئيسية' : 'Home Overview'}
                  </a>
                </li>
                <li>
                  <a
                    href={buildRouteHref('/team')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/team');
                    }}
                    className="hover:text-[#141416] dark:hover:text-[#FFFFFF] hover:underline"
                  >
                    {isAr ? 'فريق البحث العلمي' : 'Research Team'}
                  </a>
                </li>
                <li>
                  <a
                    href={buildRouteHref('/references')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/references');
                    }}
                    className="hover:text-[#141416] dark:hover:text-[#FFFFFF] hover:underline"
                  >
                    {isAr ? 'المراجع العلمية' : 'Scientific References'}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
