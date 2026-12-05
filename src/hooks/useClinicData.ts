import {useEffect, useState} from 'react';
import {onAuthStateChanged, type User} from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import {
  DEFAULT_CLINIC_INFO,
  DEFAULT_DOCTORS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICES,
} from '../data/defaultClinicData';
import {
  OperationType,
  PRIMARY_ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  testConnection,
} from '../lib/firebase';
import type {
  Appointment,
  ClinicInfo,
  DentalService,
  Doctor,
  GalleryItem,
  PatientReview,
} from '../types/clinic';

export interface ClinicDataState {
  clinicInfo: ClinicInfo;
  services: DentalService[];
  doctors: Doctor[];
  reviews: PatientReview[];
  allReviews: PatientReview[];
  gallery: GalleryItem[];
  appointments: Appointment[];
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isLoadingPublic: boolean;
  hasSeededData: boolean;
}

export function useClinicData(): ClinicDataState {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdminInCollection, setIsAdminInCollection] = useState(false);

  const [clinicInfo, setClinicInfo] = useState<ClinicInfo>(DEFAULT_CLINIC_INFO);
  const [services, setServices] = useState<DentalService[]>(DEFAULT_SERVICES);
  const [doctors, setDoctors] = useState<Doctor[]>(DEFAULT_DOCTORS);
  const [reviews, setReviews] = useState<PatientReview[]>(DEFAULT_REVIEWS);
  const [allReviews, setAllReviews] = useState<PatientReview[]>(DEFAULT_REVIEWS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoadingPublic, setIsLoadingPublic] = useState(true);
  const [hasSeededData, setHasSeededData] = useState(false);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Check if user exists in /admins/{uid} when signed in
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setIsAdminInCollection(false);
      return;
    }
    if (user.email === PRIMARY_ADMIN_EMAIL) {
      setIsAdminInCollection(true);
      return;
    }
    const adminDocRef = doc(db, 'admins', user.uid);
    const unsubscribe = onSnapshot(
      adminDocRef,
      (snap) => {
        setIsAdminInCollection(snap.exists());
      },
      () => {
        setIsAdminInCollection(false);
      },
    );
    return () => unsubscribe();
  }, [authReady, user]);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      (user.email === PRIMARY_ADMIN_EMAIL || isAdminInCollection),
  );

  // Public Firestore listeners
  useEffect(() => {
    let resolvedCount = 0;
    const markResolved = () => {
      resolvedCount += 1;
      if (resolvedCount >= 5) {
        setIsLoadingPublic(false);
      }
    };

    const unsubClinic = onSnapshot(
      doc(db, 'clinic_info', 'main'),
      (snap) => {
        if (snap.exists()) {
          setClinicInfo({id: snap.id, ...(snap.data() as Omit<ClinicInfo, 'id'>)});
          setHasSeededData(true);
        }
        markResolved();
      },
      (err) => {
        markResolved();
        handleFirestoreError(err, OperationType.GET, 'clinic_info/main');
      },
    );

    const unsubServices = onSnapshot(
      query(collection(db, 'services'), orderBy('order', 'asc')),
      (snap) => {
        if (!snap.empty) {
          setServices(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<DentalService, 'id'>),
            })),
          );
          setHasSeededData(true);
        } else {
          setServices(DEFAULT_SERVICES);
        }
        markResolved();
      },
      (err) => {
        markResolved();
        handleFirestoreError(err, OperationType.LIST, 'services');
      },
    );

    const unsubDoctors = onSnapshot(
      query(collection(db, 'doctors'), orderBy('order', 'asc')),
      (snap) => {
        if (!snap.empty) {
          setDoctors(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<Doctor, 'id'>),
            })),
          );
        } else {
          setDoctors(DEFAULT_DOCTORS);
        }
        markResolved();
      },
      (err) => {
        markResolved();
        handleFirestoreError(err, OperationType.LIST, 'doctors');
      },
    );

    const unsubPublicReviews = onSnapshot(
      query(collection(db, 'reviews'), where('status', '==', 'approved')),
      (snap) => {
        if (!snap.empty) {
          setReviews(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<PatientReview, 'id'>),
            })),
          );
        } else {
          setReviews(DEFAULT_REVIEWS);
        }
        markResolved();
      },
      (err) => {
        markResolved();
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      },
    );

    const unsubGallery = onSnapshot(
      query(collection(db, 'gallery'), orderBy('order', 'asc')),
      (snap) => {
        if (!snap.empty) {
          setGallery(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<GalleryItem, 'id'>),
            })),
          );
        } else {
          setGallery(DEFAULT_GALLERY);
        }
        markResolved();
      },
      (err) => {
        markResolved();
        handleFirestoreError(err, OperationType.LIST, 'gallery');
      },
    );

    return () => {
      unsubClinic();
      unsubServices();
      unsubDoctors();
      unsubPublicReviews();
      unsubGallery();
    };
  }, []);

  // Admin-only listeners (Appointments PII + all Reviews including pending/hidden)
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setAppointments([]);
      return;
    }

    const unsubAppointments = onSnapshot(
      query(collection(db, 'appointments'), orderBy('createdAt', 'desc')),
      (snap) => {
        setAppointments(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Appointment, 'id'>),
          })),
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'appointments');
      },
    );

    const unsubAllReviews = onSnapshot(
      query(collection(db, 'reviews'), orderBy('createdAt', 'desc')),
      (snap) => {
        if (!snap.empty) {
          setAllReviews(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<PatientReview, 'id'>),
            })),
          );
        } else {
          setAllReviews([]);
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      },
    );

    return () => {
      unsubAppointments();
      unsubAllReviews();
    };
  }, [authReady, isAdmin]);

  return {
    clinicInfo,
    services,
    doctors,
    reviews,
    allReviews,
    gallery,
    appointments,
    user,
    authReady,
    isAdmin,
    isLoadingPublic,
    hasSeededData,
  };
}
