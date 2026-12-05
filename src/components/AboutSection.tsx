import {CLINIC_IMAGES} from '../data/defaultClinicData';
import type {Translations} from '../data/translations';
import type {ClinicInfo, Language} from '../types/clinic';
import {SafeClinicImage} from './DentalLogo';

interface AboutSectionProps {
  clinicInfo: ClinicInfo;
  language: Language;
  t: Translations;
}

export function AboutSection({clinicInfo, language, t}: AboutSectionProps) {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F7FBFD] border-y border-[#DCECF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Equipment & Clinical Suite Visual */}
          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[300px] rounded-3xl overflow-hidden border border-[#DCECF2] bg-white">
              <SafeClinicImage
                src={CLINIC_IMAGES.equipment}
                alt={t.about.title}
                fallbackTitle={clinicInfo.name}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>

          {/* Clinic Overview, Mission, Values & Standards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0D9488] mb-3">
              {t.about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-5 [text-wrap:balance]">
              {t.about.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed mb-8 max-w-2xl">
              {clinicInfo.aboutText[language]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div className="bg-white border border-[#DCECF2] rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-[#0F2430] mb-2">
                  {t.about.missionTitle}
                </h3>
                <p className="text-sm text-[#4A6572] leading-relaxed">
                  {clinicInfo.mission[language]}
                </p>
              </div>
              <div className="bg-[#EFFAF6] border border-[#CBEFE2] rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-[#0F2430] mb-2">
                  {t.about.valuesTitle}
                </h3>
                <p className="text-sm text-[#4A6572] leading-relaxed">
                  {clinicInfo.values[language]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#DCECF2]">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-sm font-semibold text-[#0F2430] mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A6572] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
