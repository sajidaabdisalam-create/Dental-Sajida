import {ArrowRight, CalendarCheck, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {CLINIC_IMAGES} from '../data/defaultClinicData';
import type {Translations} from '../data/translations';
import type {ClinicInfo, Language} from '../types/clinic';
import {SafeClinicImage} from './DentalLogo';

interface HeroSectionProps {
  clinicInfo: ClinicInfo;
  language: Language;
  t: Translations;
  onBookClick: () => void;
}

export function HeroSection({
  clinicInfo,
  language,
  t,
  onBookClick,
}: HeroSectionProps) {
  const stats = [
    {
      value: `${clinicInfo.yearsExperience}+`,
      label: t.hero.stats.years,
    },
    {
      value: `${clinicInfo.patientsServed.toLocaleString('en-US')}+`,
      label: t.hero.stats.patients,
    },
    {
      value: `${clinicInfo.specialistsCount}`,
      label: t.hero.stats.specialists,
    },
    {
      value: `${clinicInfo.satisfactionRate}%`,
      label: t.hero.stats.satisfaction,
    },
  ];

  return (
    <section
      id="top"
      className="relative bg-gradient-to-b from-[#F4FAFC] via-white to-white pt-10 pb-16 lg:pt-14 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#0D9488] mb-4 tracking-wide">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-tight text-[#0F2430] mb-6 [text-wrap:balance]">
              {clinicInfo.tagline[language]}
            </h1>

            <p className="text-base sm:text-lg text-[#4A6572] leading-relaxed max-w-xl mb-8">
              {clinicInfo.heroSubtitle[language]}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0D9488] text-white text-sm sm:text-base font-semibold hover:bg-[#0F766E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>{t.hero.ctaBook}</span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0F2430] border border-[#DCECF2] text-sm sm:text-base font-semibold hover:border-[#0D9488] hover:text-[#0D9488] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaServices}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#4A6572]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                {clinicInfo.address[language]}
              </span>
              <span aria-hidden="true" className="text-[#94B0BE]">
                ·
              </span>
              <span>{clinicInfo.workingHours[language]}</span>
            </div>
          </div>

          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-3xl overflow-hidden border border-[#DCECF2] bg-[#EEF7FA] shadow-sm">
              <SafeClinicImage
                src={CLINIC_IMAGES.hero}
                alt={clinicInfo.name}
                fallbackTitle={clinicInfo.name}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Clinic Advantages + Real Statistics Row */}
        <div className="mt-14 pt-10 border-t border-[#DCECF2]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#F7FBFD] border border-[#DCECF2] rounded-2xl p-6"
              >
                <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#0D9488] mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-[#4A6572]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.hero.advantages.map((adv, idx) => (
              <div
                key={adv.title}
                className="bg-white border border-[#DCECF2] rounded-2xl p-6 hover:border-[#0D9488]/40 transition-colors duration-150"
              >
                <div className="font-mono-tabular text-xs font-semibold text-[#0284C7] mb-2">
                  0{idx + 1}.
                </div>
                <h2 className="text-base font-semibold text-[#0F2430] mb-1.5">
                  {adv.title}
                </h2>
                <p className="text-sm text-[#4A6572] leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
