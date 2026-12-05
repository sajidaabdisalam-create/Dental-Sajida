import {CheckCircle2, MessageSquarePlus, Star, X} from 'lucide-react';
import {doc, serverTimestamp, setDoc} from 'firebase/firestore';
import {type FormEvent, useState} from 'react';
import type {Translations} from '../data/translations';
import {
  OperationType,
  db,
  handleFirestoreError,
  sanitizeLocalizedText,
  sanitizeString,
} from '../lib/firebase';
import type {Language, PatientReview} from '../types/clinic';

interface ReviewsSectionProps {
  reviews: PatientReview[];
  language: Language;
  t: Translations;
}

export function ReviewsSection({reviews, language, t}: ReviewsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [treatment, setTreatment] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const cleanName = sanitizeString(name, 100);
    const cleanComment = sanitizeString(comment, 1500);
    const cleanTreatment = sanitizeString(treatment, 150) || t.nav.services;

    if (cleanName.length < 2 || cleanComment.length < 4) {
      setErrorMsg(t.reviews.validationError);
      return;
    }

    setSubmitting(true);
    const docId = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    try {
      await setDoc(doc(db, 'reviews', docId), {
        patientName: cleanName,
        treatmentLabel: sanitizeLocalizedText(
          {kg: cleanTreatment, ru: cleanTreatment, en: cleanTreatment},
          150,
        ),
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        comment: sanitizeLocalizedText(
          {kg: cleanComment, ru: cleanComment, en: cleanComment},
          1500,
        ),
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      setName('');
      setTreatment('');
      setComment('');
    } catch (error) {
      setErrorMsg(t.booking.errors.submitFailed);
      try {
        handleFirestoreError(error, OperationType.CREATE, `reviews/${docId}`);
      } catch {
        // Handled via inline feedback
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D9488] mb-2">
              {t.reviews.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2430] leading-tight mb-3 [text-wrap:balance]">
              {t.reviews.title}
            </h2>
            <p className="text-base text-[#4A6572] leading-relaxed">
              {t.reviews.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMsg(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EEF7FA] text-[#0D9488] text-sm font-semibold hover:bg-[#0D9488] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{t.reviews.leaveReviewBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#F7FBFD] border border-[#DCECF2] rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-1" aria-label={`${rev.rating} / 5`}>
                    {Array.from({length: 5}).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-[#CBD5E1]'
                        }`}
                      />
                    ))}
                    <span className="ml-2 font-mono-tabular text-xs font-semibold text-[#4A6572]">
                      {rev.rating}.0 / 5
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#0284C7]">
                    {rev.treatmentLabel[language]}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#0F2430] leading-relaxed mb-6">
                  «{rev.comment[language]}»
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCECF2] text-sm font-semibold text-[#0F2430]">
                {rev.patientName}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {modalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0F2430]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white border border-[#DCECF2] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.reviews.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.reviews.closeBtn}
                className="w-10 h-10 rounded-full hover:bg-[#EEF7FA] flex items-center justify-center text-[#4A6572] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#0D9488] mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-[#0F2430] mb-2">
                  {t.reviews.reviewSubmittedTitle}
                </h4>
                <p className="text-sm text-[#4A6572] mb-6">
                  {t.reviews.reviewSubmittedBody}
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-sm font-semibold cursor-pointer"
                >
                  {t.reviews.closeBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <p className="text-xs text-[#4A6572]">{t.reviews.modalSubtitle}</p>
                {errorMsg ? (
                  <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl p-3">
                    {errorMsg}
                  </p>
                ) : null}

                <div>
                  <label className="block text-xs font-semibold text-[#0F2430] mb-1.5">
                    {t.reviews.yourName} *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2430] mb-1.5">
                    {t.reviews.treatmentName}
                  </label>
                  <input
                    type="text"
                    maxLength={150}
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2430] mb-1.5">
                    {t.reviews.ratingLabel}
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer"
                        aria-label={`${star}`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? 'text-amber-500 fill-amber-400'
                              : 'text-[#CBD5E1]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2430] mb-1.5">
                    {t.reviews.commentLabel} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={1500}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  {t.reviews.submitReview}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
