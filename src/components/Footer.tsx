import {Lock} from 'lucide-react';
import type {Translations} from '../data/translations';
import type {ClinicInfo, Language} from '../types/clinic';
import {DentalLogo} from './DentalLogo';

interface FooterProps {
  clinicInfo: ClinicInfo;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  onOpenAdmin: () => void;
}

const LANGUAGES: {code: Language; label: string}[] = [
  {code: 'kg', label: 'KG'},
  {code: 'ru', label: 'RU'},
  {code: 'en', label: 'EN'},
];

export function Footer({
  clinicInfo,
  language,
  onLanguageChange,
  t,
  onOpenAdmin,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F2430] text-white pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <DentalLogo className="w-8 h-8" />
              <span className="font-display text-xl font-semibold tracking-tight text-white">
                {clinicInfo.name}
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {clinicInfo.tagline[language]}. {clinicInfo.heroSubtitle[language]}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-[#5EEAD4] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#5EEAD4] transition-colors">
                  {t.nav.doctors}
                </a>
              </li>
              <li>
                <a href="#prices" className="hover:text-[#5EEAD4] transition-colors">
                  {t.nav.prices}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#5EEAD4] transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#5EEAD4] transition-colors">
                  {t.nav.bookNow}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p>{clinicInfo.address[language]}</p>
              <p>
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                  className="font-mono-tabular hover:text-[#5EEAD4] transition-colors"
                >
                  {clinicInfo.phone}
                </a>
              </p>
              <p>{clinicInfo.workingHours[language]}</p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-[#5EEAD4]">
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp
                </a>
                {clinicInfo.instagramUrl ? (
                  <a
                    href={clinicInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Instagram
                  </a>
                ) : null}
                {clinicInfo.telegramUrl ? (
                  <a
                    href={clinicInfo.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Telegram
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Language Switcher & Admin Access */}
          <div className="lg:col-span-2 flex flex-col justify-between items-start lg:items-end gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3 lg:text-right">
                {t.footer.languageTitle}
              </h3>
              <div className="inline-flex items-center bg-white/10 p-1 rounded-full">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onLanguageChange(item.code)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                      language === item.code
                        ? 'bg-[#0D9488] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.footer.adminAccess}</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {clinicInfo.name}. {t.footer.rights}
          </p>
          <p>{clinicInfo.email}</p>
        </div>
      </div>
    </footer>
  );
}
