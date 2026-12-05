import type {User} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Calendar,
  Check,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  Settings,
  ShieldAlert,
  Stethoscope,
  Trash2,
  Users,
  MessageSquare,
} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import {
  CLINIC_IMAGES,
  DEFAULT_CLINIC_INFO,
  DEFAULT_DOCTORS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICES,
} from '../data/defaultClinicData';
import type {Translations} from '../data/translations';
import {
  OperationType,
  db,
  handleFirestoreError,
  isValidDocumentId,
  isValidSafeUrl,
  sanitizeLocalizedText,
  sanitizeString,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../lib/firebase';
import type {
  Appointment,
  AppointmentStatus,
  ClinicInfo,
  DentalService,
  Doctor,
  GalleryCategory,
  GalleryItem,
  Language,
  LocalizedText,
  PatientReview,
  ServiceCategory,
} from '../types/clinic';
import {DentalLogo, SafeClinicImage} from './DentalLogo';

interface AdminPanelProps {
  clinicInfo: ClinicInfo;
  services: DentalService[];
  doctors: Doctor[];
  reviews: PatientReview[];
  gallery: GalleryItem[];
  appointments: Appointment[];
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  hasSeededData: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  onBackToSite: () => void;
}

type AdminTab =
  | 'appointments'
  | 'services'
  | 'doctors'
  | 'reviews'
  | 'gallery'
  | 'clinic';

const emptyLocalized = (): LocalizedText => ({kg: '', ru: '', en: ''});

function LocalizedInputs({
  label,
  value,
  onChange,
  multiline = false,
  t,
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  t: Translations;
}) {
  const fields: {key: Language; title: string}[] = [
    {key: 'kg', title: t.admin.common.kgLabel},
    {key: 'ru', title: t.admin.common.ruLabel},
    {key: 'en', title: t.admin.common.enLabel},
  ];
  return (
    <div className="space-y-2.5 bg-[#F7FBFD] border border-[#DCECF2] rounded-2xl p-4">
      <div className="text-xs font-semibold text-[#0F2430]">{label}</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-[11px] font-medium text-[#4A6572] mb-1">
              {f.title}
            </label>
            {multiline ? (
              <textarea
                rows={3}
                value={value[f.key]}
                onChange={(e) => onChange({...value, [f.key]: e.target.value})}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCECF2] text-xs text-[#0F2430] focus:outline-none focus:border-[#0D9488]"
              />
            ) : (
              <input
                type="text"
                value={value[f.key]}
                onChange={(e) => onChange({...value, [f.key]: e.target.value})}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#DCECF2] text-xs text-[#0F2430] focus:outline-none focus:border-[#0D9488]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminPanel({
  clinicInfo,
  services,
  doctors,
  reviews,
  gallery,
  appointments,
  user,
  authReady,
  isAdmin,
  hasSeededData,
  language,
  onLanguageChange,
  t,
  onBackToSite,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('appointments');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  // Appointments filter
  const [apptFilter, setApptFilter] = useState<'all' | AppointmentStatus>('all');

  // Service Form State
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [srvForm, setSrvForm] = useState<{
    order: number;
    category: ServiceCategory;
    iconKey: string;
    title: LocalizedText;
    shortDesc: LocalizedText;
    fullDesc: LocalizedText;
    priceKgs: number;
    pricePrefix: boolean;
    durationMinutes: number;
    warranty: LocalizedText;
    isFeatured: boolean;
  }>({
    order: services.length + 1,
    category: 'therapy',
    iconKey: 'shield',
    title: emptyLocalized(),
    shortDesc: emptyLocalized(),
    fullDesc: emptyLocalized(),
    priceKgs: 2500,
    pricePrefix: false,
    durationMinutes: 45,
    warranty: {kg: '1 жыл кепилдик', ru: 'Гарантия 1 год', en: '1-year warranty'},
    isFeatured: false,
  });

  // Doctor Form State
  const [editingDoctorId, setEditingDoctorId] = useState<string | null>(null);
  const [showDoctorForm, setShowDoctorForm] = useState(false);
  const [docForm, setDocForm] = useState<{
    order: number;
    fullName: string;
    specialty: LocalizedText;
    experienceYears: number;
    bio: LocalizedText;
    education: LocalizedText;
    photoUrl: string;
  }>({
    order: doctors.length + 1,
    fullName: '',
    specialty: emptyLocalized(),
    experienceYears: 5,
    bio: emptyLocalized(),
    education: emptyLocalized(),
    photoUrl: CLINIC_IMAGES.doctorImplant,
  });

  // Gallery Form State
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [galForm, setGalForm] = useState<{
    order: number;
    category: GalleryCategory;
    title: LocalizedText;
    caption: LocalizedText;
    imageUrl: string;
    patientConsent: boolean;
  }>({
    order: gallery.length + 1,
    category: 'interior',
    title: emptyLocalized(),
    caption: emptyLocalized(),
    imageUrl: CLINIC_IMAGES.hero,
    patientConsent: true,
  });

  // Review Add Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revForm, setRevForm] = useState<{
    patientName: string;
    treatmentLabel: LocalizedText;
    rating: number;
    comment: LocalizedText;
  }>({
    patientName: '',
    treatmentLabel: emptyLocalized(),
    rating: 5,
    comment: emptyLocalized(),
  });

  // Clinic Info Form State
  const [clinicForm, setClinicForm] = useState<ClinicInfo>(clinicInfo);

  useEffect(() => {
    setClinicForm(clinicInfo);
  }, [clinicInfo]);

  const notifySaved = (msg = t.admin.common.savedNotice) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  // Seed default data into Firestore
  const handleSeedDatabase = async () => {
    setSeeding(true);
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'clinic_info', 'main'), {
        name: DEFAULT_CLINIC_INFO.name,
        tagline: DEFAULT_CLINIC_INFO.tagline,
        heroSubtitle: DEFAULT_CLINIC_INFO.heroSubtitle,
        aboutText: DEFAULT_CLINIC_INFO.aboutText,
        mission: DEFAULT_CLINIC_INFO.mission,
        values: DEFAULT_CLINIC_INFO.values,
        address: DEFAULT_CLINIC_INFO.address,
        workingHours: DEFAULT_CLINIC_INFO.workingHours,
        phone: DEFAULT_CLINIC_INFO.phone,
        whatsapp: DEFAULT_CLINIC_INFO.whatsapp,
        email: DEFAULT_CLINIC_INFO.email,
        instagramUrl: DEFAULT_CLINIC_INFO.instagramUrl || '',
        facebookUrl: DEFAULT_CLINIC_INFO.facebookUrl || '',
        telegramUrl: DEFAULT_CLINIC_INFO.telegramUrl || '',
        lat: DEFAULT_CLINIC_INFO.lat,
        lng: DEFAULT_CLINIC_INFO.lng,
        yearsExperience: DEFAULT_CLINIC_INFO.yearsExperience,
        patientsServed: DEFAULT_CLINIC_INFO.patientsServed,
        specialistsCount: DEFAULT_CLINIC_INFO.specialistsCount,
        satisfactionRate: DEFAULT_CLINIC_INFO.satisfactionRate,
        updatedAt: serverTimestamp(),
      });

      DEFAULT_SERVICES.forEach((srv) => {
        const {id, ...rest} = srv;
        batch.set(doc(db, 'services', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      });

      DEFAULT_DOCTORS.forEach((d) => {
        const {id, ...rest} = d;
        batch.set(doc(db, 'doctors', id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
      });

      DEFAULT_REVIEWS.forEach((r) => {
        const {id, ...rest} = r;
        batch.set(doc(db, 'reviews', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      });

      DEFAULT_GALLERY.forEach((g) => {
        const {id, ...rest} = g;
        batch.set(doc(db, 'gallery', id), {
          ...rest,
          createdAt: serverTimestamp(),
        });
      });

      await batch.commit();
      notifySaved(t.admin.seedSuccess);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
    } finally {
      setSeeding(false);
    }
  };

  // --- Appointments Handlers ---
  const handleUpdateAppointmentStatus = async (
    id: string,
    status: AppointmentStatus,
  ) => {
    if (!isValidDocumentId(id)) return;
    try {
      await updateDoc(doc(db, 'appointments', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `appointments/${id}`);
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    if (!isValidDocumentId(id)) return;
    try {
      await deleteDoc(doc(db, 'appointments', id));
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `appointments/${id}`);
    }
  };

  // --- Services Handlers ---
  const openEditService = (srv: DentalService) => {
    setEditingServiceId(srv.id);
    setSrvForm({
      order: srv.order,
      category: srv.category,
      iconKey: srv.iconKey,
      title: {...srv.title},
      shortDesc: {...srv.shortDesc},
      fullDesc: {...srv.fullDesc},
      priceKgs: srv.priceKgs,
      pricePrefix: srv.pricePrefix,
      durationMinutes: srv.durationMinutes,
      warranty: {...srv.warranty},
      isFeatured: srv.isFeatured,
    });
    setShowServiceForm(true);
  };

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault();
    const id =
      editingServiceId ||
      `srv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    if (!isValidDocumentId(id)) return;

    const payload = {
      order: Math.max(0, Math.min(1000, Number(srvForm.order) || 1)),
      category: srvForm.category,
      iconKey: sanitizeString(srvForm.iconKey || 'shield', 40),
      title: sanitizeLocalizedText(srvForm.title, 200),
      shortDesc: sanitizeLocalizedText(srvForm.shortDesc, 400),
      fullDesc: sanitizeLocalizedText(srvForm.fullDesc, 2000),
      priceKgs: Math.max(0, Math.min(10000000, Number(srvForm.priceKgs) || 0)),
      pricePrefix: Boolean(srvForm.pricePrefix),
      durationMinutes: Math.max(
        5,
        Math.min(600, Number(srvForm.durationMinutes) || 30),
      ),
      warranty: sanitizeLocalizedText(srvForm.warranty, 200),
      isFeatured: Boolean(srvForm.isFeatured),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'services', id), payload);
      setShowServiceForm(false);
      setEditingServiceId(null);
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `services/${id}`);
    }
  };

  const handleQuickPriceUpdate = async (srv: DentalService, newPrice: number) => {
    if (!isValidDocumentId(srv.id)) return;
    const clamped = Math.max(0, Math.min(10000000, Number(newPrice) || 0));
    try {
      await updateDoc(doc(db, 'services', srv.id), {
        priceKgs: clamped,
        updatedAt: serverTimestamp(),
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `services/${srv.id}`);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!isValidDocumentId(id)) return;
    try {
      await deleteDoc(doc(db, 'services', id));
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
    }
  };

  // --- Doctors Handlers ---
  const openEditDoctor = (d: Doctor) => {
    setEditingDoctorId(d.id);
    setDocForm({
      order: d.order,
      fullName: d.fullName,
      specialty: {...d.specialty},
      experienceYears: d.experienceYears,
      bio: {...d.bio},
      education: {...d.education},
      photoUrl: d.photoUrl,
    });
    setShowDoctorForm(true);
  };

  const handleSaveDoctor = async (e: FormEvent) => {
    e.preventDefault();
    const id =
      editingDoctorId ||
      `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    if (!isValidDocumentId(id)) return;

    const safePhoto = isValidSafeUrl(docForm.photoUrl)
      ? sanitizeString(docForm.photoUrl, 500)
      : CLINIC_IMAGES.doctorImplant;

    const payload = {
      order: Math.max(0, Math.min(1000, Number(docForm.order) || 1)),
      fullName: sanitizeString(docForm.fullName, 120) || 'Specialist',
      specialty: sanitizeLocalizedText(docForm.specialty, 200),
      experienceYears: Math.max(
        0,
        Math.min(80, Number(docForm.experienceYears) || 1),
      ),
      bio: sanitizeLocalizedText(docForm.bio, 1500),
      education: sanitizeLocalizedText(docForm.education, 500),
      photoUrl: safePhoto || CLINIC_IMAGES.doctorImplant,
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'doctors', id), payload);
      setShowDoctorForm(false);
      setEditingDoctorId(null);
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `doctors/${id}`);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
    if (!isValidDocumentId(id)) return;
    try {
      await deleteDoc(doc(db, 'doctors', id));
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `doctors/${id}`);
    }
  };

  // --- Reviews Handlers ---
  const handleToggleReviewStatus = async (
    rev: PatientReview,
    nextStatus: 'approved' | 'hidden',
  ) => {
    if (!isValidDocumentId(rev.id)) return;
    try {
      await updateDoc(doc(db, 'reviews', rev.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reviews/${rev.id}`);
    }
  };

  const handleAddReview = async (e: FormEvent) => {
    e.preventDefault();
    const id = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'reviews', id), {
        patientName: sanitizeString(revForm.patientName, 100) || 'Patient',
        treatmentLabel: sanitizeLocalizedText(revForm.treatmentLabel, 150),
        rating: Math.min(5, Math.max(1, Number(revForm.rating) || 5)),
        comment: sanitizeLocalizedText(revForm.comment, 1500),
        status: 'approved',
        createdAt: serverTimestamp(),
      });
      setShowReviewForm(false);
      setRevForm({
        patientName: '',
        treatmentLabel: emptyLocalized(),
        rating: 5,
        comment: emptyLocalized(),
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reviews/${id}`);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!isValidDocumentId(id)) return;
    try {
      await deleteDoc(doc(db, 'reviews', id));
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
    }
  };

  // --- Gallery Handlers ---
  const handleAddGalleryItem = async (e: FormEvent) => {
    e.preventDefault();
    const id = `gal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const safeImg = isValidSafeUrl(galForm.imageUrl)
      ? sanitizeString(galForm.imageUrl, 500)
      : CLINIC_IMAGES.hero;

    try {
      await setDoc(doc(db, 'gallery', id), {
        order: Math.max(0, Math.min(1000, Number(galForm.order) || 1)),
        category: galForm.category,
        title: sanitizeLocalizedText(galForm.title, 200),
        caption: sanitizeLocalizedText(galForm.caption, 600),
        imageUrl: safeImg || CLINIC_IMAGES.hero,
        patientConsent: Boolean(galForm.patientConsent),
        createdAt: serverTimestamp(),
      });
      setShowGalleryForm(false);
      setGalForm({
        order: gallery.length + 2,
        category: 'interior',
        title: emptyLocalized(),
        caption: emptyLocalized(),
        imageUrl: CLINIC_IMAGES.hero,
        patientConsent: true,
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `gallery/${id}`);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!isValidDocumentId(id)) return;
    try {
      await deleteDoc(doc(db, 'gallery', id));
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
    }
  };

  // --- Clinic Info Handler ---
  const handleSaveClinicInfo = async (e: FormEvent) => {
    e.preventDefault();
    const digitsOnlyWhatsapp =
      clinicForm.whatsapp.replace(/\D/g, '').slice(0, 20) || '996555240800';

    try {
      await setDoc(doc(db, 'clinic_info', 'main'), {
        name: sanitizeString(clinicForm.name, 120) || 'Aiva Dental',
        tagline: sanitizeLocalizedText(clinicForm.tagline, 300),
        heroSubtitle: sanitizeLocalizedText(clinicForm.heroSubtitle, 600),
        aboutText: sanitizeLocalizedText(clinicForm.aboutText, 2000),
        mission: sanitizeLocalizedText(clinicForm.mission, 1000),
        values: sanitizeLocalizedText(clinicForm.values, 1000),
        address: sanitizeLocalizedText(clinicForm.address, 300),
        workingHours: sanitizeLocalizedText(clinicForm.workingHours, 300),
        phone: sanitizeString(clinicForm.phone, 32) || '+996 555 240 800',
        whatsapp: digitsOnlyWhatsapp,
        email: sanitizeString(clinicForm.email, 120) || 'info@aivadental.kg',
        instagramUrl: sanitizeString(clinicForm.instagramUrl || '', 300),
        facebookUrl: sanitizeString(clinicForm.facebookUrl || '', 300),
        telegramUrl: sanitizeString(clinicForm.telegramUrl || '', 300),
        lat: Math.max(-90, Math.min(90, Number(clinicForm.lat) || 42.8746)),
        lng: Math.max(-180, Math.min(180, Number(clinicForm.lng) || 74.5872)),
        yearsExperience: Math.max(
          0,
          Math.min(200, Number(clinicForm.yearsExperience) || 0),
        ),
        patientsServed: Math.max(
          0,
          Math.min(10000000, Number(clinicForm.patientsServed) || 0),
        ),
        specialistsCount: Math.max(
          0,
          Math.min(500, Number(clinicForm.specialistsCount) || 0),
        ),
        satisfactionRate: Math.max(
          0,
          Math.min(100, Number(clinicForm.satisfactionRate) || 0),
        ),
        updatedAt: serverTimestamp(),
      });
      notifySaved();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'clinic_info/main');
    }
  };

  // --- Auth Gates ---
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F7FBFD] flex items-center justify-center p-6">
        <p className="text-sm text-[#4A6572]">{t.admin.common.loading}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7FBFD] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#DCECF2] rounded-3xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-[#EFFAF6] border border-[#CBEFE2] text-[#0D9488] flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#0F2430] mb-2">
            {t.admin.signInTitle}
          </h1>
          <p className="text-sm text-[#4A6572] leading-relaxed mb-7">
            {t.admin.signInSubtitle}
          </p>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => void signInAdminWithGoogle()}
              className="w-full py-3 px-6 rounded-full bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              {t.admin.signInGoogle}
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="w-full py-3 px-6 rounded-full border border-[#DCECF2] text-sm font-medium text-[#4A6572] hover:text-[#0F2430] transition-colors cursor-pointer"
            >
              {t.admin.backToSite}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F7FBFD] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#DCECF2] rounded-3xl p-8 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#0F2430] mb-2">
            {t.admin.unauthorizedTitle}
          </h1>
          <p className="text-sm text-[#4A6572] leading-relaxed mb-2">
            {t.admin.unauthorizedBody}
          </p>
          <p className="text-xs font-mono-tabular text-[#4A6572] mb-6">
            {user.email}
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="w-full py-3 px-6 rounded-full bg-[#0F2430] text-white text-sm font-semibold cursor-pointer"
            >
              {t.admin.signOut}
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="w-full py-3 px-6 rounded-full border border-[#DCECF2] text-sm font-medium text-[#4A6572] cursor-pointer"
            >
              {t.admin.backToSite}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredAppointments =
    apptFilter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === apptFilter);

  const tabs: {id: AdminTab; label: string; icon: typeof Calendar}[] = [
    {id: 'appointments', label: t.admin.tabs.appointments, icon: Calendar},
    {id: 'services', label: t.admin.tabs.services, icon: Stethoscope},
    {id: 'doctors', label: t.admin.tabs.doctors, icon: Users},
    {id: 'reviews', label: t.admin.tabs.reviews, icon: MessageSquare},
    {id: 'gallery', label: t.admin.tabs.gallery, icon: ImageIcon},
    {id: 'clinic', label: t.admin.tabs.clinic, icon: Settings},
  ];

  return (
    <div className="min-h-screen bg-[#F7FBFD]">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#DCECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <DentalLogo className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-semibold text-[#0F2430] whitespace-nowrap">
              {t.admin.title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-[#EEF7FA] p-1 rounded-full border border-[#DCECF2]">
              {(['kg', 'ru', 'en'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full cursor-pointer ${
                    language === code
                      ? 'bg-white text-[#0D9488]'
                      : 'text-[#4A6572]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DCECF2] text-xs font-semibold text-[#0F2430] hover:border-[#0D9488] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.admin.backToSite}</span>
            </button>

            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F2430] text-white text-xs font-semibold hover:bg-[#1E3A4C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.admin.signOut}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Status Toast */}
        {statusMessage ? (
          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#EFFAF6] border border-[#0D9488]/30 text-[#0D9488] text-sm font-medium">
            <Check className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        ) : null}

        {/* Seed Banner when Firestore has not yet been seeded */}
        {!hasSeededData ? (
          <div className="bg-white border border-[#BAE6FD] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#EEF7FA] text-[#0284C7] flex items-center justify-center shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#0F2430]">
                  {t.admin.seedTitle}
                </h2>
                <p className="text-xs text-[#4A6572] mt-0.5">
                  {t.admin.seedDesc}
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeedDatabase()}
              className="px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {seeding ? t.admin.seeding : t.admin.seedBtn}
            </button>
          </div>
        ) : null}

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-white border border-[#DCECF2] rounded-2xl p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0D9488] text-white'
                    : 'text-[#4A6572] hover:bg-[#F7FBFD] hover:text-[#0F2430]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: APPOINTMENTS */}
        {activeTab === 'appointments' ? (
          <section className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.appointments} ({filteredAppointments.length})
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setApptFilter(st)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        apptFilter === st
                          ? 'bg-[#0D9488] text-white'
                          : 'bg-[#EEF7FA] text-[#4A6572]'
                      }`}
                    >
                      {t.admin.appointmentsUi[st]}
                    </button>
                  ),
                )}
              </div>
            </div>

            {filteredAppointments.length === 0 ? (
              <p className="text-sm text-[#4A6572] py-8 text-center">
                {t.admin.common.empty}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#DCECF2] text-xs text-[#4A6572]">
                      <th className="py-3 pr-4">{t.admin.appointmentsUi.patient}</th>
                      <th className="py-3 px-4">{t.admin.appointmentsUi.service}</th>
                      <th className="py-3 px-4">{t.admin.appointmentsUi.dateTime}</th>
                      <th className="py-3 px-4">{t.admin.appointmentsUi.notes}</th>
                      <th className="py-3 px-4">{t.admin.appointmentsUi.status}</th>
                      <th className="py-3 pl-4 text-right">{t.prices.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF7FA]">
                    {filteredAppointments.map((appt) => (
                      <tr key={appt.id}>
                        <td className="py-4 pr-4">
                          <div className="font-semibold text-[#0F2430]">
                            {appt.patientName}
                          </div>
                          <a
                            href={`tel:${appt.phone.replace(/\s+/g, '')}`}
                            className="font-mono-tabular text-xs text-[#0D9488] hover:underline"
                          >
                            {appt.phone}
                          </a>
                        </td>
                        <td className="py-4 px-4 text-[#0F2430]">
                          {appt.serviceTitle}
                        </td>
                        <td className="py-4 px-4 font-mono-tabular text-xs text-[#4A6572] whitespace-nowrap">
                          {appt.appointmentDate} · {appt.appointmentTime}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#4A6572] max-w-xs">
                          {appt.notes || '—'}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            value={appt.status}
                            onChange={(e) =>
                              void handleUpdateAppointmentStatus(
                                appt.id,
                                e.target.value as AppointmentStatus,
                              )
                            }
                            className="px-3 py-1.5 rounded-full bg-[#F7FBFD] border border-[#DCECF2] text-xs font-semibold text-[#0F2430]"
                          >
                            <option value="pending">
                              {t.admin.appointmentsUi.pending}
                            </option>
                            <option value="confirmed">
                              {t.admin.appointmentsUi.confirmed}
                            </option>
                            <option value="completed">
                              {t.admin.appointmentsUi.completed}
                            </option>
                            <option value="cancelled">
                              {t.admin.appointmentsUi.cancelled}
                            </option>
                          </select>
                        </td>
                        <td className="py-4 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => void handleDeleteAppointment(appt.id)}
                            aria-label={t.admin.common.delete}
                            className="p-2 rounded-full text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : null}

        {/* TAB 2: SERVICES & KGS PRICES */}
        {activeTab === 'services' ? (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.services} ({services.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingServiceId(null);
                  setSrvForm({
                    order: services.length + 1,
                    category: 'therapy',
                    iconKey: 'shield',
                    title: emptyLocalized(),
                    shortDesc: emptyLocalized(),
                    fullDesc: emptyLocalized(),
                    priceKgs: 2500,
                    pricePrefix: false,
                    durationMinutes: 45,
                    warranty: {
                      kg: '1 жыл кепилдик',
                      ru: 'Гарантия 1 год',
                      en: '1-year warranty',
                    },
                    isFeatured: false,
                  });
                  setShowServiceForm(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.admin.servicesUi.addTitle}</span>
              </button>
            </div>

            {showServiceForm ? (
              <form
                onSubmit={(e) => void handleSaveService(e)}
                className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-5"
              >
                <h3 className="text-lg font-semibold text-[#0F2430]">
                  {editingServiceId
                    ? t.admin.servicesUi.editTitle
                    : t.admin.servicesUi.addTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.servicesUi.category}
                    </label>
                    <select
                      value={srvForm.category}
                      onChange={(e) =>
                        setSrvForm({
                          ...srvForm,
                          category: e.target.value as ServiceCategory,
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    >
                      {(Object.keys(t.services.categories) as ServiceCategory[]).map(
                        (c) => (
                          <option key={c} value={c}>
                            {t.services.categories[c]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.servicesUi.priceKgs}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={srvForm.priceKgs}
                      onChange={(e) =>
                        setSrvForm({...srvForm, priceKgs: Number(e.target.value)})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.servicesUi.durationMin}
                    </label>
                    <input
                      type="number"
                      min={5}
                      value={srvForm.durationMinutes}
                      onChange={(e) =>
                        setSrvForm({
                          ...srvForm,
                          durationMinutes: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      Order #
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={srvForm.order}
                      onChange={(e) =>
                        setSrvForm({...srvForm, order: Number(e.target.value)})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-xs font-medium text-[#0F2430]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={srvForm.pricePrefix}
                      onChange={(e) =>
                        setSrvForm({...srvForm, pricePrefix: e.target.checked})
                      }
                    />
                    <span>{t.admin.servicesUi.pricePrefix}</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={srvForm.isFeatured}
                      onChange={(e) =>
                        setSrvForm({...srvForm, isFeatured: e.target.checked})
                      }
                    />
                    <span>{t.admin.servicesUi.featured}</span>
                  </label>
                </div>

                <LocalizedInputs
                  label={t.admin.servicesUi.titleField}
                  value={srvForm.title}
                  onChange={(title) => setSrvForm({...srvForm, title})}
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.servicesUi.shortDescField}
                  value={srvForm.shortDesc}
                  onChange={(shortDesc) => setSrvForm({...srvForm, shortDesc})}
                  multiline
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.servicesUi.fullDescField}
                  value={srvForm.fullDesc}
                  onChange={(fullDesc) => setSrvForm({...srvForm, fullDesc})}
                  multiline
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.servicesUi.warrantyField}
                  value={srvForm.warranty}
                  onChange={(warranty) => setSrvForm({...srvForm, warranty})}
                  t={t}
                />

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowServiceForm(false)}
                    className="px-5 py-2.5 rounded-full border border-[#DCECF2] text-xs font-semibold text-[#4A6572] cursor-pointer"
                  >
                    {t.admin.common.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
                  >
                    {t.admin.common.save}
                  </button>
                </div>
              </form>
            ) : null}

            <div className="bg-white border border-[#DCECF2] rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F7FBFD] border-b border-[#DCECF2] text-xs text-[#4A6572]">
                      <th className="py-3.5 px-5">#</th>
                      <th className="py-3.5 px-4">{t.prices.colService}</th>
                      <th className="py-3.5 px-4">{t.admin.servicesUi.priceKgs}</th>
                      <th className="py-3.5 px-5 text-right">{t.prices.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF7FA]">
                    {services.map((srv) => (
                      <tr key={srv.id}>
                        <td className="py-3.5 px-5 font-mono-tabular text-xs text-[#4A6572]">
                          {srv.order}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-[#0F2430]">
                            {srv.title[language]}
                          </div>
                          <div className="text-xs text-[#4A6572]">
                            {t.services.categories[srv.category]}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="inline-flex items-center gap-2">
                            <input
                              type="number"
                              defaultValue={srv.priceKgs}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (val !== srv.priceKgs) {
                                  void handleQuickPriceUpdate(srv, val);
                                }
                              }}
                              className="w-28 px-3 py-1.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] font-mono-tabular text-xs font-semibold text-[#0F2430]"
                            />
                            <span className="text-xs text-[#4A6572]">KGS</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => openEditService(srv)}
                            className="p-2 rounded-full text-[#0D9488] hover:bg-[#EFFAF6] cursor-pointer"
                            aria-label={t.admin.common.edit}
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteService(srv.id)}
                            className="p-2 rounded-full text-rose-600 hover:bg-rose-50 cursor-pointer"
                            aria-label={t.admin.common.delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}

        {/* TAB 3: DOCTORS */}
        {activeTab === 'doctors' ? (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.doctors} ({doctors.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingDoctorId(null);
                  setDocForm({
                    order: doctors.length + 1,
                    fullName: '',
                    specialty: emptyLocalized(),
                    experienceYears: 5,
                    bio: emptyLocalized(),
                    education: emptyLocalized(),
                    photoUrl: CLINIC_IMAGES.doctorImplant,
                  });
                  setShowDoctorForm(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.admin.doctorsUi.addTitle}</span>
              </button>
            </div>

            {showDoctorForm ? (
              <form
                onSubmit={(e) => void handleSaveDoctor(e)}
                className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-5"
              >
                <h3 className="text-lg font-semibold text-[#0F2430]">
                  {editingDoctorId
                    ? t.admin.doctorsUi.editTitle
                    : t.admin.doctorsUi.addTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.doctorsUi.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={docForm.fullName}
                      onChange={(e) =>
                        setDocForm({...docForm, fullName: e.target.value})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.doctorsUi.experienceYears}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={80}
                      value={docForm.experienceYears}
                      onChange={(e) =>
                        setDocForm({
                          ...docForm,
                          experienceYears: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.doctorsUi.photoUrl}
                    </label>
                    <select
                      value={docForm.photoUrl}
                      onChange={(e) =>
                        setDocForm({...docForm, photoUrl: e.target.value})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    >
                      <option value={CLINIC_IMAGES.doctorImplant}>
                        Doctor Portrait 1
                      </option>
                      <option value={CLINIC_IMAGES.doctorOrtho}>
                        Doctor Portrait 2
                      </option>
                      <option value={CLINIC_IMAGES.doctorPediatric}>
                        Doctor Portrait 3
                      </option>
                    </select>
                  </div>
                </div>

                <LocalizedInputs
                  label={t.admin.doctorsUi.specialty}
                  value={docForm.specialty}
                  onChange={(specialty) => setDocForm({...docForm, specialty})}
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.doctorsUi.education}
                  value={docForm.education}
                  onChange={(education) => setDocForm({...docForm, education})}
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.doctorsUi.bio}
                  value={docForm.bio}
                  onChange={(bio) => setDocForm({...docForm, bio})}
                  multiline
                  t={t}
                />

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDoctorForm(false)}
                    className="px-5 py-2.5 rounded-full border border-[#DCECF2] text-xs font-semibold text-[#4A6572] cursor-pointer"
                  >
                    {t.admin.common.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
                  >
                    {t.admin.common.save}
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((d) => (
                <div
                  key={d.id}
                  className="bg-white border border-[#DCECF2] rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#EEF7FA]">
                      <SafeClinicImage
                        src={d.photoUrl}
                        alt={d.fullName}
                        fallbackTitle={d.fullName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-medium text-[#0284C7] mb-1">
                        {d.specialty[language]} · {d.experienceYears}{' '}
                        {t.doctors.yearsUnit}
                      </div>
                      <h3 className="text-base font-semibold text-[#0F2430] mb-2">
                        {d.fullName}
                      </h3>
                      <p className="text-xs text-[#4A6572] line-clamp-3">
                        {d.bio[language]}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openEditDoctor(d)}
                      className="px-3 py-1.5 rounded-full bg-[#EEF7FA] text-[#0D9488] text-xs font-semibold cursor-pointer"
                    >
                      {t.admin.common.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteDoctor(d.id)}
                      className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold cursor-pointer"
                    >
                      {t.admin.common.delete}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* TAB 4: REVIEWS MODERATION */}
        {activeTab === 'reviews' ? (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.reviews} ({reviews.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.admin.reviewsUi.addTitle}</span>
              </button>
            </div>

            {showReviewForm ? (
              <form
                onSubmit={(e) => void handleAddReview(e)}
                className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.reviewsUi.patientName}
                    </label>
                    <input
                      type="text"
                      required
                      value={revForm.patientName}
                      onChange={(e) =>
                        setRevForm({...revForm, patientName: e.target.value})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.reviewsUi.rating}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={revForm.rating}
                      onChange={(e) =>
                        setRevForm({...revForm, rating: Number(e.target.value)})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                    />
                  </div>
                </div>
                <LocalizedInputs
                  label={t.reviews.treatmentName}
                  value={revForm.treatmentLabel}
                  onChange={(treatmentLabel) =>
                    setRevForm({...revForm, treatmentLabel})
                  }
                  t={t}
                />
                <LocalizedInputs
                  label={t.reviews.commentLabel}
                  value={revForm.comment}
                  onChange={(comment) => setRevForm({...revForm, comment})}
                  multiline
                  t={t}
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-5 py-2 rounded-full border border-[#DCECF2] text-xs font-semibold text-[#4A6572] cursor-pointer"
                  >
                    {t.admin.common.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.admin.common.save}
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold text-[#0F2430]">
                        {rev.patientName}
                      </div>
                      <div className="text-xs text-[#0284C7]">
                        {rev.treatmentLabel[language]} · {rev.rating}.0 / 5
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#0D9488]">
                      {t.admin.reviewsUi[rev.status]}
                    </span>
                  </div>

                  <p className="text-sm text-[#4A6572]">
                    «{rev.comment[language]}»
                  </p>

                  <div className="pt-3 border-t border-[#EEF7FA] flex justify-end gap-2">
                    {rev.status !== 'approved' ? (
                      <button
                        type="button"
                        onClick={() =>
                          void handleToggleReviewStatus(rev, 'approved')
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EFFAF6] text-[#0D9488] text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.admin.reviewsUi.approveBtn}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          void handleToggleReviewStatus(rev, 'hidden')
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EEF7FA] text-[#4A6572] text-xs font-semibold cursor-pointer"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>{t.admin.reviewsUi.hideBtn}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleDeleteReview(rev.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.admin.common.delete}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* TAB 5: GALLERY */}
        {activeTab === 'gallery' ? (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.gallery} ({gallery.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowGalleryForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.admin.galleryUi.addTitle}</span>
              </button>
            </div>

            {showGalleryForm ? (
              <form
                onSubmit={(e) => void handleAddGalleryItem(e)}
                className="bg-white border border-[#DCECF2] rounded-3xl p-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.galleryUi.category}
                    </label>
                    <select
                      value={galForm.category}
                      onChange={(e) =>
                        setGalForm({
                          ...galForm,
                          category: e.target.value as GalleryCategory,
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    >
                      {(Object.keys(t.gallery.categories) as GalleryCategory[]).map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {t.gallery.categories[cat]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                      {t.admin.galleryUi.imageUrl}
                    </label>
                    <select
                      value={galForm.imageUrl}
                      onChange={(e) =>
                        setGalForm({...galForm, imageUrl: e.target.value})
                      }
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                    >
                      <option value={CLINIC_IMAGES.hero}>Clinic Interior</option>
                      <option value={CLINIC_IMAGES.equipment}>
                        3D Dental Equipment
                      </option>
                      <option value={CLINIC_IMAGES.smileCare}>
                        Patient Smile Care
                      </option>
                      <option value={CLINIC_IMAGES.doctorImplant}>
                        Doctor Consultation
                      </option>
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0F2430] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={galForm.patientConsent}
                        onChange={(e) =>
                          setGalForm({
                            ...galForm,
                            patientConsent: e.target.checked,
                          })
                        }
                      />
                      <span>{t.admin.galleryUi.consent}</span>
                    </label>
                  </div>
                </div>

                <LocalizedInputs
                  label={t.admin.galleryUi.titleField}
                  value={galForm.title}
                  onChange={(title) => setGalForm({...galForm, title})}
                  t={t}
                />
                <LocalizedInputs
                  label={t.admin.galleryUi.captionField}
                  value={galForm.caption}
                  onChange={(caption) => setGalForm({...galForm, caption})}
                  t={t}
                />

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowGalleryForm(false)}
                    className="px-5 py-2.5 rounded-full border border-[#DCECF2] text-xs font-semibold text-[#4A6572] cursor-pointer"
                  >
                    {t.admin.common.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.admin.common.save}
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCECF2] rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#EEF7FA]">
                      <SafeClinicImage
                        src={item.imageUrl}
                        alt={item.title[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-xs font-medium text-[#0284C7] mb-1">
                        {t.gallery.categories[item.category]}
                      </div>
                      <h3 className="text-sm font-semibold text-[#0F2430] mb-1">
                        {item.title[language]}
                      </h3>
                      <p className="text-xs text-[#4A6572]">
                        {item.caption[language]}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => void handleDeleteGalleryItem(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.admin.common.delete}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* TAB 6: CLINIC INFO & REAL STATS */}
        {activeTab === 'clinic' ? (
          <form
            onSubmit={(e) => void handleSaveClinicInfo(e)}
            className="bg-white border border-[#DCECF2] rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2430]">
                {t.admin.tabs.clinic}
              </h2>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                {t.admin.clinicUi.saveSettings}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.clinicName}
                </label>
                <input
                  type="text"
                  value={clinicForm.name}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, name: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.phone}
                </label>
                <input
                  type="text"
                  value={clinicForm.phone}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, phone: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.whatsapp}
                </label>
                <input
                  type="text"
                  value={clinicForm.whatsapp}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, whatsapp: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.email}
                </label>
                <input
                  type="email"
                  value={clinicForm.email}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, email: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.yearsExperience}
                </label>
                <input
                  type="number"
                  value={clinicForm.yearsExperience}
                  onChange={(e) =>
                    setClinicForm({
                      ...clinicForm,
                      yearsExperience: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.patientsServed}
                </label>
                <input
                  type="number"
                  value={clinicForm.patientsServed}
                  onChange={(e) =>
                    setClinicForm({
                      ...clinicForm,
                      patientsServed: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.specialistsCount}
                </label>
                <input
                  type="number"
                  value={clinicForm.specialistsCount}
                  onChange={(e) =>
                    setClinicForm({
                      ...clinicForm,
                      specialistsCount: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.satisfactionRate}
                </label>
                <input
                  type="number"
                  value={clinicForm.satisfactionRate}
                  onChange={(e) =>
                    setClinicForm({
                      ...clinicForm,
                      satisfactionRate: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.lat}
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={clinicForm.lat}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, lat: Number(e.target.value)})
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.lng}
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={clinicForm.lng}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, lng: Number(e.target.value)})
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs font-mono-tabular"
                />
              </div>
            </div>

            <LocalizedInputs
              label={t.admin.clinicUi.tagline}
              value={clinicForm.tagline}
              onChange={(tagline) => setClinicForm({...clinicForm, tagline})}
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.heroSubtitle}
              value={clinicForm.heroSubtitle}
              onChange={(heroSubtitle) =>
                setClinicForm({...clinicForm, heroSubtitle})
              }
              multiline
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.aboutText}
              value={clinicForm.aboutText}
              onChange={(aboutText) => setClinicForm({...clinicForm, aboutText})}
              multiline
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.mission}
              value={clinicForm.mission}
              onChange={(mission) => setClinicForm({...clinicForm, mission})}
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.values}
              value={clinicForm.values}
              onChange={(values) => setClinicForm({...clinicForm, values})}
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.address}
              value={clinicForm.address}
              onChange={(address) => setClinicForm({...clinicForm, address})}
              t={t}
            />
            <LocalizedInputs
              label={t.admin.clinicUi.workingHours}
              value={clinicForm.workingHours}
              onChange={(workingHours) =>
                setClinicForm({...clinicForm, workingHours})
              }
              t={t}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.instagramUrl}
                </label>
                <input
                  type="url"
                  value={clinicForm.instagramUrl || ''}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, instagramUrl: e.target.value})
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.facebookUrl}
                </label>
                <input
                  type="url"
                  value={clinicForm.facebookUrl || ''}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, facebookUrl: e.target.value})
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2430] mb-1">
                  {t.admin.clinicUi.telegramUrl}
                </label>
                <input
                  type="url"
                  value={clinicForm.telegramUrl || ''}
                  onChange={(e) =>
                    setClinicForm({...clinicForm, telegramUrl: e.target.value})
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7FBFD] border border-[#DCECF2] text-xs"
                />
              </div>
            </div>
          </form>
        ) : null}
      </main>
    </div>
  );
}
