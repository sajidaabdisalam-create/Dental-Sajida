import {Award, CalendarCheck} from 'lucide-react';
import type {Translations} from '../data/translations';
import type {Doctor, Language} from '../types/clinic';
import {SafeClinicImage} from './DentalLogo';

interface DoctorsSectionProps {
  doctors: Doctor[];
  language: Language;
  t: Translations;
  onBookConsultation: () => void;
}

export function DoctorsSection({
  doctors,
  language,
  t,
  onBookConsultation,
}: DoctorsSectionProps) {
  return (
    <section id="doctors" className="py-16 lg:py-24 bg-[#F7FBFD] border-y border-[#DCECF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D9488] mb-2">
              {t.doctors.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
              {t.doctors.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed">
              {t.doctors.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onBookConsultation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#DCECF2] text-sm font-semibold text-[#0F2430] hover:border-[#0D9488] hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <CalendarCheck className="w-4 h-4 text-[#0D9488]" />
            <span>{t.doctors.bookConsultation}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <article
              key={doctor.id}
              className="bg-white border border-[#DCECF2] rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] w-full bg-[#EEF7FA] overflow-hidden">
                <SafeClinicImage
                  src={doctor.photoUrl}
                  alt={doctor.fullName}
                  fallbackTitle={doctor.fullName}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#0284C7] mb-1.5">
                    {doctor.specialty[language]} · {doctor.experienceYears}{' '}
                    {t.doctors.yearsUnit}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F2430] mb-3">
                    {doctor.fullName}
                  </h3>
                  <p className="text-sm text-[#4A6572] leading-relaxed mb-5">
                    {doctor.bio[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EEF7FA] flex items-start gap-2.5 text-xs text-[#4A6572]">
                  <Award className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>{doctor.education[language]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
