import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {useState} from 'react';
import type {Translations} from '../data/translations';
import type {ClinicInfo, Language} from '../types/clinic';

interface ContactSectionProps {
  clinicInfo: ClinicInfo;
  language: Language;
  t: Translations;
}

function ClinicMapCanvas({
  clinicInfo,
  language,
  t,
}: ContactSectionProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const status = useApiLoadingStatus();

  const position = {
    lat: Number(clinicInfo.lat) || 42.8746,
    lng: Number(clinicInfo.lng) || 74.5872,
  };

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EEF7FA] p-6 text-center">
        <MapPin className="w-8 h-8 text-[#0D9488] mb-2" />
        <p className="text-sm font-medium text-[#0F2430] mb-1">
          {clinicInfo.address[language]}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${position.lat},${position.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#0D9488] hover:underline mt-2 inline-flex items-center gap-1"
        >
          <span>{t.contact.directionsBtn}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={position}
      center={position}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={position}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={clinicInfo.name}
      >
        <Pin
          background="#0D9488"
          borderColor="#0F766E"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker ? (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfoOpen(false)}
          maxWidth={240}
        >
          <div className="p-1 text-[#0F2430]">
            <div className="font-semibold text-sm mb-0.5">{clinicInfo.name}</div>
            <div className="text-xs text-[#4A6572] mb-1.5">
              {clinicInfo.address[language]}
            </div>
            <div className="text-xs font-medium text-[#0D9488]">
              {clinicInfo.phone}
            </div>
          </div>
        </InfoWindow>
      ) : null}
    </GoogleMap>
  );
}

export function ContactSection({
  clinicInfo,
  language,
  t,
}: ContactSectionProps) {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const gmpLocale = language === 'kg' ? 'ky' : language;
  const position = {
    lat: Number(clinicInfo.lat) || 42.8746,
    lng: Number(clinicInfo.lng) || 74.5872,
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0D9488] mb-2">
            {t.contact.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
            {t.contact.title}
          </h2>
          <p className="text-base text-[#4A6572] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Cards */}
          <div className="lg:col-span-5 bg-[#F7FBFD] border border-[#DCECF2] rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#DCECF2] flex items-center justify-center text-[#0D9488] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4A6572] mb-0.5">
                    {t.contact.addressLabel}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#0F2430]">
                    {clinicInfo.address[language]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#DCECF2] flex items-center justify-center text-[#0D9488] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4A6572] mb-0.5">
                    {t.contact.phoneLabel}
                  </div>
                  <a
                    href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                    className="font-mono-tabular text-base font-semibold text-[#0F2430] hover:text-[#0D9488] transition-colors"
                  >
                    {clinicInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#DCECF2] flex items-center justify-center text-[#0D9488] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4A6572] mb-0.5">
                    {t.contact.hoursLabel}
                  </div>
                  <div className="text-sm font-semibold text-[#0F2430]">
                    {clinicInfo.workingHours[language]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#DCECF2] flex items-center justify-center text-[#0D9488] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#4A6572] mb-0.5">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${clinicInfo.email}`}
                    className="text-sm font-semibold text-[#0F2430] hover:text-[#0D9488] transition-colors"
                  >
                    {clinicInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#DCECF2] space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-[#DCECF2] text-[#0F2430] text-sm font-semibold hover:border-[#0D9488] hover:text-[#0D9488] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.contact.callBtn}</span>
                </a>
              </div>

              <div>
                <div className="text-xs font-medium text-[#4A6572] mb-2">
                  {t.contact.socialsLabel}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#0284C7]">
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
                  {clinicInfo.facebookUrl ? (
                    <a
                      href={clinicInfo.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      Facebook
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
          </div>

          {/* Interactive Google Maps Container (Explicit height required per CF2) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-full lg:min-h-[440px] rounded-3xl overflow-hidden border border-[#DCECF2] bg-[#EEF7FA]">
              {mapsApiKey ? (
                <APIProvider
                  apiKey={mapsApiKey}
                  libraries={['marker']}
                  language={gmpLocale}
                  region="KG"
                >
                  <ClinicMapCanvas
                    clinicInfo={clinicInfo}
                    language={language}
                    t={t}
                  />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-8 h-8 text-[#0D9488] mb-2" />
                  <p className="text-sm text-[#4A6572]">
                    {t.contact.mapMissingKey}
                  </p>
                </div>
              )}
            </div>
            <div className="mt-3 flex justify-end">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${position.lat},${position.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline"
              >
                <span>{t.contact.directionsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
