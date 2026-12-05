import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import type {Translations} from '../data/translations';
import type {Language} from '../types/clinic';
import {DentalLogo} from './DentalLogo';

interface NavbarProps {
  clinicName: string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  onBookClick: () => void;
}

const LANGUAGES: {code: Language; label: string}[] = [
  {code: 'kg', label: 'KG'},
  {code: 'ru', label: 'RU'},
  {code: 'en', label: 'EN'},
];

export function Navbar({
  clinicName,
  language,
  onLanguageChange,
  t,
  onBookClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {href: '#services', label: t.nav.services},
    {href: '#doctors', label: t.nav.doctors},
    {href: '#prices', label: t.nav.prices},
    {href: '#gallery', label: t.nav.gallery},
    {href: '#contact', label: t.nav.contact},
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCECF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg"
        >
          <DentalLogo className="w-8 h-8 shrink-0" />
          <span className="font-display text-xl font-semibold tracking-tight text-[#0F2430] whitespace-nowrap shrink-0">
            {clinicName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A6572]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0D9488] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0D9488]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher (KG | RU | EN) + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center bg-[#EEF7FA] p-1 rounded-full border border-[#DCECF2]"
          >
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0D9488] shadow-xs'
                      : 'text-[#4A6572] hover:text-[#0F2430]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
          >
            {t.nav.bookNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0F2430] hover:bg-[#EEF7FA] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#DCECF2] bg-white px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#0F2430] hover:bg-[#EEF7FA] hover:text-[#0D9488] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-6 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              {t.nav.bookNow}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
