import {AlertCircle, CalendarCheck, CheckCircle2, MessageCircle} from 'lucide-react';
import {doc, serverTimestamp, setDoc} from 'firebase/firestore';
import {type FormEvent, useEffect, useState} from 'react';
import type {Translations} from '../data/translations';
import {
  OperationType,
  db,
  handleFirestoreError,
  isValidDocumentId,
  isValidPhone,
  sanitizeString,
} from '../lib/firebase';
import type {ClinicInfo, DentalService, Language} from '../types/clinic';

interface BookingSectionProps {
  clinicInfo: ClinicInfo;
  services: DentalService[];
  selectedServiceId: string;
  language: Language;
  t: Translations;
}

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingSection({
  clinicInfo,
  services,
  selectedServiceId,
  language,
  t,
}: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || services[0]?.id || '');
  const [appointmentDate, setAppointmentDate] = useState(getTodayIso());
  const [appointmentTime, setAppointmentTime] = useState('10:00');
  const [notes, setNotes] = useState('');

  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<{
    id: string;
    patientName: string;
    serviceTitle: string;
    date: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    } else if (!serviceId && services.length > 0) {
      setServiceId(services[0].id);
    }
  }, [selectedServiceId, services, serviceId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const cleanName = sanitizeString(patientName, 120);
    const cleanPhone = sanitizeString(phone, 32);
    const cleanNotes = sanitizeString(notes, 1000);

    if (cleanName.length < 2) {
      setValidationError(t.booking.errors.nameRequired);
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setValidationError(t.booking.errors.phoneInvalid);
      return;
    }
    const chosenService = services.find((s) => s.id === serviceId);
    if (!chosenService || !isValidDocumentId(chosenService.id)) {
      setValidationError(t.booking.errors.serviceRequired);
      return;
    }
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(appointmentDate)) {
      setValidationError(t.booking.errors.dateRequired);
      return;
    }
    if (appointmentDate < getTodayIso()) {
      setValidationError(t.booking.errors.datePast);
      return;
    }
    if (!/^[0-9]{2}:[0-9]{2}$/.test(appointmentTime)) {
      setValidationError(t.booking.errors.timeRequired);
      return;
    }

    setIsSubmitting(true);
    const docId = `appt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const serviceTitle = sanitizeString(chosenService.title[language], 200);

    try {
      await setDoc(doc(db, 'appointments', docId), {
        patientName: cleanName,
        phone: cleanPhone,
        serviceId: chosenService.id,
        serviceTitle,
        appointmentDate,
        appointmentTime,
        notes: cleanNotes,
        language,
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      setSubmittedRef({
        id: docId.slice(-8).toUpperCase(),
        patientName: cleanName,
        serviceTitle,
        date: appointmentDate,
        time: appointmentTime,
      });
      setPatientName('');
      setPhone('');
      setNotes('');
    } catch (error) {
      setValidationError(t.booking.errors.submitFailed);
      try {
        handleFirestoreError(error, OperationType.CREATE, `appointments/${docId}`);
      } catch {
        // Error surfaced cleanly via validationError banner without crashing the form
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappConfirmUrl = submittedRef
    ? `https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(
        `${clinicInfo.name} (#${submittedRef.id}): ${submittedRef.patientName} — ${submittedRef.serviceTitle}, ${submittedRef.date} ${submittedRef.time}`,
      )}`
    : `https://wa.me/${clinicInfo.whatsapp}`;

  return (
    <section
      id="booking"
      className="py-16 lg:py-24 bg-gradient-to-b from-[#EEF7FA] to-[#F7FBFD] border-y border-[#DCECF2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Explanation Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0D9488] mb-2">
              {t.booking.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-4 [text-wrap:balance]">
              {t.booking.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed mb-8">
              {t.booking.subtitle}
            </p>

            <div className="bg-white border border-[#DCECF2] rounded-2xl p-6 space-y-4">
              <div>
                <div className="text-xs font-medium text-[#4A6572]">
                  {t.contact.hoursLabel}
                </div>
                <div className="text-sm font-semibold text-[#0F2430] mt-0.5">
                  {clinicInfo.workingHours[language]}
                </div>
              </div>
              <div className="pt-4 border-t border-[#EEF7FA]">
                <div className="text-xs font-medium text-[#4A6572]">
                  {t.contact.phoneLabel}
                </div>
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                  className="font-mono-tabular text-base font-semibold text-[#0D9488] hover:underline mt-0.5 inline-block"
                >
                  {clinicInfo.phone}
                </a>
              </div>
              <div className="pt-4 border-t border-[#EEF7FA]">
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFFAF6] border border-[#CBEFE2] text-sm font-semibold text-[#0D9488] hover:bg-[#0D9488] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DCECF2] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs">
              {submittedRef ? (
                <div className="py-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#EFFAF6] border border-[#CBEFE2] text-[#0D9488] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F2430] mb-3">
                    {t.booking.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A6572] max-w-md mx-auto mb-6 leading-relaxed">
                    {t.booking.successMessage}
                  </p>

                  <div className="bg-[#F7FBFD] border border-[#DCECF2] rounded-2xl p-5 max-w-md mx-auto text-left space-y-2 mb-8 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4A6572]">{t.booking.refCodeLabel}:</span>
                      <span className="font-mono-tabular font-semibold text-[#0F2430]">
                        #{submittedRef.id}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4A6572]">{t.admin.appointmentsUi.service}:</span>
                      <span className="font-medium text-[#0F2430] text-right">
                        {submittedRef.serviceTitle}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#4A6572]">{t.admin.appointmentsUi.dateTime}:</span>
                      <span className="font-mono-tabular font-medium text-[#0F2430]">
                        {submittedRef.date} · {submittedRef.time}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.booking.whatsappConfirmBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-6 py-3 rounded-full border border-[#DCECF2] text-sm font-semibold text-[#0F2430] hover:border-[#0D9488] transition-colors cursor-pointer"
                    >
                      {t.booking.newBookingBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {validationError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
                      <span>{validationError}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#0F2430] mb-2"
                      >
                        {t.booking.nameLabel}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        maxLength={120}
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.booking.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] placeholder:text-[#7B95A3] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#0F2430] mb-2"
                      >
                        {t.booking.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        maxLength={32}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.booking.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] placeholder:text-[#7B95A3] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors font-mono-tabular"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-[#0F2430] mb-2"
                    >
                      {t.booking.serviceLabel}
                    </label>
                    <select
                      id="booking-service"
                      required
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors"
                    >
                      <option value="">{t.booking.servicePlaceholder}</option>
                      {services.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.title[language]} — {srv.priceKgs.toLocaleString('en-US')} KGS
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#0F2430] mb-2"
                      >
                        {t.booking.dateLabel}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors font-mono-tabular"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-sm font-semibold text-[#0F2430] mb-2"
                      >
                        {t.booking.timeLabel}
                      </label>
                      <select
                        id="booking-time"
                        required
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors font-mono-tabular"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-semibold text-[#0F2430] mb-2"
                    >
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      maxLength={1000}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm text-[#0F2430] placeholder:text-[#7B95A3] focus:outline-none focus:border-[#0D9488] focus:bg-white transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#0D9488] text-white text-base font-semibold hover:bg-[#0F766E] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    <span>
                      {isSubmitting ? t.booking.submittingBtn : t.booking.submitBtn}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
