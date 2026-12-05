import type {GalleryCategory, Language, ServiceCategory} from '../types/clinic';

export interface Translations {
  nav: {
    services: string;
    doctors: string;
    prices: string;
    gallery: string;
    contact: string;
    bookNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    ctaBook: string;
    ctaServices: string;
    scrollHint: string;
    advantagesTitle: string;
    advantages: {
      title: string;
      desc: string;
    }[];
    stats: {
      years: string;
      patients: string;
      specialists: string;
      satisfaction: string;
    };
  };
  about: {
    kicker: string;
    title: string;
    missionTitle: string;
    valuesTitle: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategories: string;
    categories: Record<ServiceCategory, string>;
    durationLabel: string;
    minutesUnit: string;
    warrantyLabel: string;
    fromPrefix: string;
    currency: string;
    bookService: string;
    detailsBtn: string;
    closeModal: string;
  };
  doctors: {
    kicker: string;
    title: string;
    subtitle: string;
    experienceLabel: string;
    yearsUnit: string;
    educationLabel: string;
    bookConsultation: string;
  };
  prices: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    colService: string;
    colCategory: string;
    colDuration: string;
    colWarranty: string;
    colPrice: string;
    colAction: string;
    bookBtn: string;
    noResults: string;
    note: string;
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successMessage: string;
    refCodeLabel: string;
    newBookingBtn: string;
    whatsappConfirmBtn: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      serviceRequired: string;
      dateRequired: string;
      datePast: string;
      timeRequired: string;
      submitFailed: string;
    };
  };
  reviews: {
    kicker: string;
    title: string;
    subtitle: string;
    leaveReviewBtn: string;
    ratingOutOf: string;
    modalTitle: string;
    modalSubtitle: string;
    yourName: string;
    treatmentName: string;
    ratingLabel: string;
    commentLabel: string;
    submitReview: string;
    reviewSubmittedTitle: string;
    reviewSubmittedBody: string;
    closeBtn: string;
    validationError: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    all: string;
    categories: Record<GalleryCategory, string>;
    consentBadge: string;
    closeLightbox: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    emailLabel: string;
    whatsappBtn: string;
    callBtn: string;
    directionsBtn: string;
    socialsLabel: string;
    mapLoading: string;
    mapMissingKey: string;
  };
  footer: {
    rights: string;
    navigationTitle: string;
    contactTitle: string;
    languageTitle: string;
    adminAccess: string;
  };
  admin: {
    title: string;
    backToSite: string;
    signInTitle: string;
    signInSubtitle: string;
    signInGoogle: string;
    signOut: string;
    unauthorizedTitle: string;
    unauthorizedBody: string;
    signedInAs: string;
    tabs: {
      appointments: string;
      services: string;
      doctors: string;
      reviews: string;
      gallery: string;
      clinic: string;
    };
    seedTitle: string;
    seedDesc: string;
    seedBtn: string;
    seeding: string;
    seedSuccess: string;
    common: {
      add: string;
      edit: string;
      save: string;
      cancel: string;
      delete: string;
      confirmDelete: string;
      loading: string;
      empty: string;
      kgLabel: string;
      ruLabel: string;
      enLabel: string;
      savedNotice: string;
    };
    appointmentsUi: {
      all: string;
      pending: string;
      confirmed: string;
      completed: string;
      cancelled: string;
      patient: string;
      service: string;
      dateTime: string;
      notes: string;
      status: string;
    };
    servicesUi: {
      addTitle: string;
      editTitle: string;
      priceKgs: string;
      durationMin: string;
      category: string;
      pricePrefix: string;
      featured: string;
      titleField: string;
      shortDescField: string;
      fullDescField: string;
      warrantyField: string;
    };
    doctorsUi: {
      addTitle: string;
      editTitle: string;
      fullName: string;
      experienceYears: string;
      photoUrl: string;
      specialty: string;
      education: string;
      bio: string;
    };
    reviewsUi: {
      addTitle: string;
      patientName: string;
      rating: string;
      status: string;
      pending: string;
      approved: string;
      hidden: string;
      approveBtn: string;
      hideBtn: string;
    };
    galleryUi: {
      addTitle: string;
      category: string;
      imageUrl: string;
      consent: string;
      titleField: string;
      captionField: string;
    };
    clinicUi: {
      saveSettings: string;
      clinicName: string;
      phone: string;
      whatsapp: string;
      email: string;
      lat: string;
      lng: string;
      yearsExperience: string;
      patientsServed: string;
      specialistsCount: string;
      satisfactionRate: string;
      tagline: string;
      heroSubtitle: string;
      aboutText: string;
      mission: string;
      values: string;
      address: string;
      workingHours: string;
      instagramUrl: string;
      facebookUrl: string;
      telegramUrl: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  kg: {
    nav: {
      services: 'Кызматтар',
      doctors: 'Дарыгерлер',
      prices: 'Баалар',
      gallery: 'Галерея',
      contact: 'Байланыш',
      bookNow: 'Жазылуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
    },
    hero: {
      eyebrow: 'Эл аралык стандарттагы стоматологиялык клиника',
      ctaBook: 'Кабыл алууга жазылуу',
      ctaServices: 'Биздин кызматтар',
      scrollHint: 'Төмөн жылдырыңыз',
      advantagesTitle: 'Клиниканын артыкчылыктары',
      advantages: [
        {
          title: '3D санариптик диагностика',
          desc: 'Томография жана микроскоп аркылуу так диагноз коюу.',
        },
        {
          title: 'Оорутпай дарылоо',
          desc: 'Заманбап коопсуз анестезия жана жумшак мамиле.',
        },
        {
          title: 'Европалык стерилизация',
          desc: 'Аспаптарды 5 баскычтуу автоклавда толук тазалоо.',
        },
        {
          title: 'Расмий кепилдик',
          desc: 'Пломбаларга, импланттарга жана винирлерге кепилдик.',
        },
      ],
      stats: {
        years: 'Жыл тажрыйба',
        patients: 'Бактылуу бейтаптар',
        specialists: 'Кесипкөй дарыгерлер',
        satisfaction: 'Ыраазы бейтаптар',
      },
    },
    about: {
      kicker: 'Клиника жөнүндө',
      title: 'Ден соолукка жана эстетикага кам көргөн заманбап борбор',
      missionTitle: 'Биздин максатыбыз',
      valuesTitle: 'Баалуулуктарыбыз',
      pillars: [
        {
          title: 'Кесипкөй дарыгерлер тобу',
          desc: 'Эл аралык сертификаттарга ээ имплантолог, ортодонт, эндодонт жана балдар стоматологдору.',
        },
        {
          title: 'Заманбап медициналык жабдуулар',
          desc: 'Немис жана швейцариялык 3D сканерлер, Carl Zeiss микроскобу жана AirFlow системасы.',
        },
        {
          title: 'Таза жана ыңгайлуу шарттар',
          desc: 'Ар бир бейтап үчүн тынч, жарык бөлмөлөр жана эң жогорку гигиена стандарты.',
        },
      ],
    },
    services: {
      kicker: 'Стоматологиялык кызматтар',
      title: 'Толук спектрдеги заманбап дарылоо',
      subtitle: 'Алдын алуучу текшерүүдөн баштап, татаал имплантацияга жана эстетикалык винирлерге чейин.',
      allCategories: 'Баары',
      categories: {
        diagnostics: 'Диагностика',
        hygiene: 'Гигиена жана агартуу',
        therapy: 'Дарылоо',
        implantology: 'Имплантация жана хирургия',
        orthodontics: 'Ортодонтия',
        pediatric: 'Балдар стоматологиясы',
        aesthetics: 'Ортопедия жана винир',
      },
      durationLabel: 'Узактыгы',
      minutesUnit: 'мүн',
      warrantyLabel: 'Кепилдик',
      fromPrefix: 'баштап',
      currency: 'KGS',
      bookService: 'Ушул кызматка жазылуу',
      detailsBtn: 'Толугураак',
      closeModal: 'Жабуу',
    },
    doctors: {
      kicker: 'Биздин адистер',
      title: 'Кесипкөй дарыгерлер жамааты',
      subtitle: 'Ар бир бейтапка жекече мамиле жасап, далилдүү медицина принциптери менен иштейбиз.',
      experienceLabel: 'Тажрыйбасы',
      yearsUnit: 'жыл',
      educationLabel: 'Билими жана сертификаттары',
      bookConsultation: 'Консультацияга жазылуу',
    },
    prices: {
      kicker: 'Ачык-айкын баа саясаты',
      title: 'Кызматтардын баалары',
      subtitle: 'Бардык баалар Кыргыз сому (KGS) менен көрсөтүлгөн. Дарылоо планы алдын ала макулдашылат.',
      searchPlaceholder: 'Кызматты издөө...',
      colService: 'Кызматтын аталышы',
      colCategory: 'Бөлүм',
      colDuration: 'Убакыт',
      colWarranty: 'Кепилдик',
      colPrice: 'Баасы (KGS)',
      colAction: 'Аракет',
      bookBtn: 'Жазылуу',
      noResults: 'Изделген кызмат табылган жок.',
      note: 'Көрсөтүлгөн баалар базалык болуп саналат. Так сумма дарыгердин текшерүүсүнөн жана 3D сүрөттөн кийин бекитилет.',
    },
    booking: {
      kicker: 'Онлайн жазылуу',
      title: 'Кабыл алууга онлайн жазылуу',
      subtitle: 'Клиникага барбай туруп эле ыңгайлуу күн менен убакытты тандаңыз. Администратор сизге 15 мүнөттө байланышат.',
      nameLabel: 'Аты-жөнүңүз *',
      namePlaceholder: 'Мисалы: Айгерим Асанова',
      phoneLabel: 'Телефон номериңиз *',
      phonePlaceholder: '+996 555 123 456',
      serviceLabel: 'Кайсы кызматка жазыласыз? *',
      servicePlaceholder: 'Кызматты тандаңыз',
      dateLabel: 'Кабыл алуу күнү *',
      timeLabel: 'Кабыл алуу убактысы *',
      notesLabel: 'Кошумча билдирүү',
      notesPlaceholder: 'Тиш ооруу же каалооңуз тууралуу кыскача жазыңыз...',
      submitBtn: 'Жазылуу',
      submittingBtn: 'Жөнөтүлүүдө...',
      successTitle: 'Сиздин жазылууңуз ийгиликтүү кабыл алынды!',
      successMessage: 'Биздин администратор жакында сиз көрсөткөн телефон номерине чалып, кабыл алууну ырастайт.',
      refCodeLabel: 'Жазылуу номери',
      newBookingBtn: 'Жаңы жазылуу толтуруу',
      whatsappConfirmBtn: 'WhatsApp аркылуу тастыктоо',
      errors: {
        nameRequired: 'Аты-жөнүңүздү толук жазыңыз (кеминде 2 тамга).',
        phoneInvalid: 'Телефон номерин туура форматта жазыңыз (мисалы: +996 555 123 456).',
        serviceRequired: 'Кызматтын түрүн тандаңыз.',
        dateRequired: 'Кабыл алуу күнүн тандаңыз.',
        datePast: 'Өтүп кеткен күндү тандоого болбойт.',
        timeRequired: 'Ыңгайлуу убакытты тандаңыз.',
        submitFailed: 'Жөнөтүүдө ката кетти. Кайра аракет кылып көрүңүз.',
      },
    },
    reviews: {
      kicker: 'Кардарлардын пикирлери',
      title: 'Бизге ишенген бейтаптардын сөздөрү',
      subtitle: 'Чыныгы тажрыйбалар жана дарылоо натыйжалары.',
      leaveReviewBtn: 'Пикир калтыруу',
      ratingOutOf: '5 ичинен',
      modalTitle: 'Клиника тууралуу пикир калтыруу',
      modalSubtitle: 'Пикириңиз модерациядан өткөндөн кийин сайтка жарыяланат.',
      yourName: 'Аты-жөнүңүз',
      treatmentName: 'Алынган кызмат',
      ratingLabel: 'Баалооңуз (1–5)',
      commentLabel: 'Пикириңиз',
      submitReview: 'Пикирди жөнөтүү',
      reviewSubmittedTitle: 'Рахмат! Пикириңиз кабыл алынды.',
      reviewSubmittedBody: 'Администратор текшергенден кийин пикир баракчада көрсөтүлөт.',
      closeBtn: 'Жабуу',
      validationError: 'Атыңызды жана пикириңизди толтуруңуз.',
    },
    gallery: {
      kicker: 'Сүрөттөр галереясы',
      title: 'Клиниканын атмосферасы жана натыйжалар',
      subtitle: 'Ички көрүнүш, заманбап жабдуулар, дарыгерлердин иш учуру жана дарылоо натыйжалары.',
      all: 'Баары',
      categories: {
        interior: 'Клиниканын ички көрүнүшү',
        doctors: 'Дарыгерлердин иш учуру',
        equipment: 'Медициналык жабдуулар',
        before_after: 'Дарылоого чейин жана кийин',
      },
      consentBadge: 'Кардардын макулдугу менен жарыяланды',
      closeLightbox: 'Сүрөттү жабуу',
    },
    contact: {
      kicker: 'Байланыш бөлүмү',
      title: 'Биз менен байланышыңыз',
      subtitle: 'Суроолоруңуз болсо чалыңыз, WhatsApp аркылуу жазыңыз же клиникага келиңиз.',
      addressLabel: 'Дарегибиз',
      phoneLabel: 'Телефон',
      hoursLabel: 'Иштөө убактысы',
      emailLabel: 'Электрондук почта',
      whatsappBtn: 'WhatsApp аркылуу жазуу',
      callBtn: 'Азыр чалуу',
      directionsBtn: 'Картадан маршрут ачуу',
      socialsLabel: 'Социалдык тармактар',
      mapLoading: 'Карта жүктөлүүдө...',
      mapMissingKey: 'Google Maps ачкычы табылган жок.',
    },
    footer: {
      rights: 'Бардык укуктар корголгон.',
      navigationTitle: 'Бөлүмдөр',
      contactTitle: 'Байланыш',
      languageTitle: 'Тил тандоо',
      adminAccess: 'Администратор панели',
    },
    admin: {
      title: 'Администратор башкаруу панели',
      backToSite: 'Сайтка кайтуу',
      signInTitle: 'Администратор кирүүсү',
      signInSubtitle: 'Кызматтарды, бааларды, дарыгерлерди, пикирлерди жана жазылууларды башкаруу үчүн Google аккаунтуңуз менен кириңиз.',
      signInGoogle: 'Google аркылуу кирүү',
      signOut: 'Чыгуу',
      unauthorizedTitle: 'Кирүүгө уруксат жок',
      unauthorizedBody: 'Бул аккаунт клиниканын администратору катары катталган эмес.',
      signedInAs: 'Администратор:',
      tabs: {
        appointments: 'Жазылуулар',
        services: 'Кызматтар & Баалар',
        doctors: 'Дарыгерлер',
        reviews: 'Пикирлер',
        gallery: 'Галерея',
        clinic: 'Клиника маалыматы',
      },
      seedTitle: 'Баштапкы маалыматтарды базага жүктөө',
      seedDesc: 'Эгер маалымат базасы азырынча бош болсо, бардык 10 кызматты, дарыгерлерди, пикирлерди жана галереяны Firestore базасына сактаңыз.',
      seedBtn: 'Базаны толтуруу',
      seeding: 'Жүктөлүүдө...',
      seedSuccess: 'Баштапкы маалыматтар базага ийгиликтүү сакталды!',
      common: {
        add: 'Кошуу',
        edit: 'Өзгөртүү',
        save: 'Сактоо',
        cancel: 'Жокко чыгаруу',
        delete: 'Өчүрүү',
        confirmDelete: 'Чындап өчүрүүнү каалайсызбы?',
        loading: 'Жүктөлүүдө...',
        empty: 'Азырынча маалымат жок.',
        kgLabel: 'Кыргызча (KG)',
        ruLabel: 'Русский (RU)',
        enLabel: 'English (EN)',
        savedNotice: 'Өзгөртүүлөр сакталды!',
      },
      appointmentsUi: {
        all: 'Баары',
        pending: 'Күтүүдө',
        confirmed: 'Ырасталды',
        completed: 'Аяктады',
        cancelled: 'Жокко чыгарылды',
        patient: 'Бейтап',
        service: 'Кызмат',
        dateTime: 'Күнү / Убактысы',
        notes: 'Билдирүү',
        status: 'Абалы',
      },
      servicesUi: {
        addTitle: 'Жаңы кызмат кошуу',
        editTitle: 'Кызматты өзгөртүү',
        priceKgs: 'Баасы (KGS)',
        durationMin: 'Узактыгы (мүнөт)',
        category: 'Категория',
        pricePrefix: '«баштап» сөзүн кошуу',
        featured: 'Башкы тизмеде белгилөө',
        titleField: 'Кызматтын аталышы',
        shortDescField: 'Кыскача түшүндүрмө',
        fullDescField: 'Толук түшүндүрмө',
        warrantyField: 'Кепилдик мөөнөтү',
      },
      doctorsUi: {
        addTitle: 'Жаңы дарыгер кошуу',
        editTitle: 'Дарыгердин маалыматын өзгөртүү',
        fullName: 'Аты-жөнү',
        experienceYears: 'Иш тажрыйбасы (жыл)',
        photoUrl: 'Сүрөт шилтемеси',
        specialty: 'Адистиги',
        education: 'Билими',
        bio: 'Кыскача өмүр баяны',
      },
      reviewsUi: {
        addTitle: 'Жаңы пикир кошуу',
        patientName: 'Кардардын аты',
        rating: 'Баалоо (1–5)',
        status: 'Абалы',
        pending: 'Күтүүдө',
        approved: 'Жарыяланды',
        hidden: 'Жашырылды',
        approveBtn: 'Жарыялоо',
        hideBtn: 'Жашыруу',
      },
      galleryUi: {
        addTitle: 'Галереяга сүрөт кошуу',
        category: 'Категория',
        imageUrl: 'Сүрөт шилтемеси',
        consent: 'Кардардын макулдугу бар',
        titleField: 'Сүрөттүн аталышы',
        captionField: 'Түшүндүрмө',
      },
      clinicUi: {
        saveSettings: 'Клиника маалыматын сактоо',
        clinicName: 'Клиниканын аталышы',
        phone: 'Телефон номери',
        whatsapp: 'WhatsApp номери (996...)',
        email: 'Email',
        lat: 'Кеңдик (Lat)',
        lng: 'Узундук (Lng)',
        yearsExperience: 'Иш тажрыйба (жыл)',
        patientsServed: 'Бейтаптар саны',
        specialistsCount: 'Дарыгерлер саны',
        satisfactionRate: 'Ыраазычылык (%)',
        tagline: 'Негизги ураан',
        heroSubtitle: 'Башкы беттеги сүрөттөмө',
        aboutText: 'Клиника жөнүндө толук текст',
        mission: 'Клиниканын максаты',
        values: 'Баалуулуктар',
        address: 'Дарек',
        workingHours: 'Иштөө убактысы',
        instagramUrl: 'Instagram шилтемеси',
        facebookUrl: 'Facebook шилтемеси',
        telegramUrl: 'Telegram шилтемеси',
      },
    },
  },
  ru: {
    nav: {
      services: 'Услуги',
      doctors: 'Врачи',
      prices: 'Цены',
      gallery: 'Галерея',
      contact: 'Контакты',
      bookNow: 'Записаться',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'Стоматологическая клиника международного уровня',
      ctaBook: 'Записаться на приём',
      ctaServices: 'Наши услуги',
      scrollHint: 'Листайте вниз',
      advantagesTitle: 'Преимущества клиники',
      advantages: [
        {
          title: '3D цифровая диагностика',
          desc: 'Точная постановка диагноза на томографе и дентальном микроскопе.',
        },
        {
          title: 'Лечение без боли',
          desc: 'Сертифицированная безопасная анестезия и деликатный подход.',
        },
        {
          title: 'Европейская стерилизация',
          desc: '5-ступенчатая стерилизация инструментов в автоклавах класса B.',
        },
        {
          title: 'Официальная гарантия',
          desc: 'Письменная гарантия на реставрации, импланты и виниры.',
        },
      ],
      stats: {
        years: 'Лет опыта',
        patients: 'Довольных пациентов',
        specialists: 'Профильных врачей',
        satisfaction: 'Уровень доверия',
      },
    },
    about: {
      kicker: 'О клинике',
      title: 'Современный центр заботы о здоровье и эстетике улыбки',
      missionTitle: 'Наша миссия',
      valuesTitle: 'Наши ценности',
      pillars: [
        {
          title: 'Команда опытных специалистов',
          desc: 'Имплантологи, ортодонты, эндодонтисты и детские стоматологи с международной практикой.',
        },
        {
          title: 'Передовое оборудование',
          desc: 'Цифровые 3D-сканеры, микроскоп Carl Zeiss и швейцарская профилактика AirFlow.',
        },
        {
          title: 'Чистота и абсолютный комфорт',
          desc: 'Светлые спокойные кабинеты, эргономичные кресла и безупречная стерильность.',
        },
      ],
    },
    services: {
      kicker: 'Стоматологические услуги',
      title: 'Полный спектр современной стоматологии',
      subtitle: 'От профилактического осмотра и гигиены до цифровой имплантации и керамических виниров.',
      allCategories: 'Все',
      categories: {
        diagnostics: 'Диагностика',
        hygiene: 'Гигиена и отбеливание',
        therapy: 'Терапия',
        implantology: 'Имплантация и хирургия',
        orthodontics: 'Ортодонтия',
        pediatric: 'Детская стоматология',
        aesthetics: 'Ортопедия и виниры',
      },
      durationLabel: 'Длительность',
      minutesUnit: 'мин',
      warrantyLabel: 'Гарантия',
      fromPrefix: 'от',
      currency: 'KGS',
      bookService: 'Записаться на услугу',
      detailsBtn: 'Подробнее',
      closeModal: 'Закрыть',
    },
    doctors: {
      kicker: 'Наши врачи',
      title: 'Команда профильных специалистов',
      subtitle: 'Мы работаем по протоколам доказательной медицины и подбираем индивидуальный план лечения.',
      experienceLabel: 'Стаж работы',
      yearsUnit: 'лет',
      educationLabel: 'Образование и сертификация',
      bookConsultation: 'Записаться на консультацию',
    },
    prices: {
      kicker: 'Прозрачный прайс-лист',
      title: 'Цены на услуги',
      subtitle: 'Все цены указаны в кыргызских сомах (KGS). Итоговый план лечения согласовывается до начала процедур.',
      searchPlaceholder: 'Поиск услуги...',
      colService: 'Наименование услуги',
      colCategory: 'Направление',
      colDuration: 'Время',
      colWarranty: 'Гарантия',
      colPrice: 'Стоимость (KGS)',
      colAction: 'Действие',
      bookBtn: 'Записаться',
      noResults: 'По вашему запросу услуги не найдены.',
      note: 'Указаны базовые цены. Точная стоимость определяется после очной консультации и 3D-диагностики.',
    },
    booking: {
      kicker: 'Онлайн-запись',
      title: 'Записаться на приём онлайн',
      subtitle: 'Выберите удобный день и время без визита в клинику. Администратор свяжется с вами в течение 15 минут.',
      nameLabel: 'Имя и фамилия *',
      namePlaceholder: 'Например: Айгерим Асанова',
      phoneLabel: 'Номер телефона *',
      phonePlaceholder: '+996 555 123 456',
      serviceLabel: 'Выберите услугу *',
      servicePlaceholder: 'Выберите направление',
      dateLabel: 'Дата приёма *',
      timeLabel: 'Время приёма *',
      notesLabel: 'Дополнительное сообщение',
      notesPlaceholder: 'Опишите жалобу или пожелания к визиту...',
      submitBtn: 'Записаться',
      submittingBtn: 'Отправка...',
      successTitle: 'Ваша заявка на приём успешно принята!',
      successMessage: 'Наш администратор перезвонит по указанному номеру и подтвердит удобное время.',
      refCodeLabel: 'Номер заявки',
      newBookingBtn: 'Создать новую запись',
      whatsappConfirmBtn: 'Подтвердить в WhatsApp',
      errors: {
        nameRequired: 'Пожалуйста, укажите имя и фамилию (минимум 2 символа).',
        phoneInvalid: 'Введите корректный номер телефона (например: +996 555 123 456).',
        serviceRequired: 'Выберите нужную услугу из списка.',
        dateRequired: 'Выберите дату приёма.',
        datePast: 'Нельзя выбрать прошедшую дату.',
        timeRequired: 'Выберите время приёма.',
        submitFailed: 'Ошибка при отправке. Пожалуйста, попробуйте ещё раз.',
      },
    },
    reviews: {
      kicker: 'Отзывы пациентов',
      title: 'Истории наших пациентов',
      subtitle: 'Реальные впечатления о качестве лечения, заботе врачей и результатах.',
      leaveReviewBtn: 'Оставить отзыв',
      ratingOutOf: 'из 5',
      modalTitle: 'Оставить отзыв о клинике',
      modalSubtitle: 'Ваш отзыв будет опубликован на сайте после проверки администратором.',
      yourName: 'Ваше имя',
      treatmentName: 'Пройденная процедура',
      ratingLabel: 'Оценка (1–5)',
      commentLabel: 'Ваш отзыв',
      submitReview: 'Отправить отзыв',
      reviewSubmittedTitle: 'Спасибо! Ваш отзыв получен.',
      reviewSubmittedBody: 'После модерации отзыв появится на странице клиники.',
      closeBtn: 'Закрыть',
      validationError: 'Пожалуйста, заполните имя и текст отзыва.',
    },
    gallery: {
      kicker: 'Фотогалерея',
      title: 'Атмосфера клиники и результаты работ',
      subtitle: 'Интерьер клиники, работа врачей, высокоточное оборудование и клинические случаи.',
      all: 'Все',
      categories: {
        interior: 'Интерьер клиники',
        doctors: 'Врачи в работе',
        equipment: 'Медицинское оборудование',
        before_after: 'До и после лечения',
      },
      consentBadge: 'Опубликовано с согласия пациента',
      closeLightbox: 'Закрыть фото',
    },
    contact: {
      kicker: 'Контакты',
      title: 'Свяжитесь с нами',
      subtitle: 'Позвоните нам, напишите в WhatsApp или постройте маршрут до клиники на карте.',
      addressLabel: 'Адрес клиники',
      phoneLabel: 'Телефон',
      hoursLabel: 'Часы работы',
      emailLabel: 'Электронная почта',
      whatsappBtn: 'Написать в WhatsApp',
      callBtn: 'Позвонить',
      directionsBtn: 'Открыть маршрут на карте',
      socialsLabel: 'Социальные сети',
      mapLoading: 'Загрузка карты...',
      mapMissingKey: 'API-ключ Google Maps не настроен.',
    },
    footer: {
      rights: 'Все права защищены.',
      navigationTitle: 'Разделы',
      contactTitle: 'Контакты',
      languageTitle: 'Язык сайта',
      adminAccess: 'Панель администратора',
    },
    admin: {
      title: 'Панель управления клиникой',
      backToSite: 'Вернуться на сайт',
      signInTitle: 'Вход для администратора',
      signInSubtitle: 'Войдите через Google-аккаунт администратора для управления услугами, ценами, врачами и записями.',
      signInGoogle: 'Войти через Google',
      signOut: 'Выйти',
      unauthorizedTitle: 'Доступ ограничен',
      unauthorizedBody: 'Этот аккаунт не имеет прав администратора клиники.',
      signedInAs: 'Администратор:',
      tabs: {
        appointments: 'Записи',
        services: 'Услуги и цены',
        doctors: 'Врачи',
        reviews: 'Отзывы',
        gallery: 'Галерея',
        clinic: 'О клинике',
      },
      seedTitle: 'Загрузить стартовые данные в базу',
      seedDesc: 'Если база данных пуста, сохраните все 10 услуг, врачей, отзывы и галерею в Firestore.',
      seedBtn: 'Инициализировать базу',
      seeding: 'Сохранение...',
      seedSuccess: 'Базовые данные успешно сохранены в Firestore!',
      common: {
        add: 'Добавить',
        edit: 'Изменить',
        save: 'Сохранить',
        cancel: 'Отмена',
        delete: 'Удалить',
        confirmDelete: 'Подтвердить удаление?',
        loading: 'Загрузка...',
        empty: 'Записей пока нет.',
        kgLabel: 'Кыргызча (KG)',
        ruLabel: 'Русский (RU)',
        enLabel: 'English (EN)',
        savedNotice: 'Изменения сохранены!',
      },
      appointmentsUi: {
        all: 'Все',
        pending: 'Ожидает',
        confirmed: 'Подтверждена',
        completed: 'Завершена',
        cancelled: 'Отменена',
        patient: 'Пациент',
        service: 'Услуга',
        dateTime: 'Дата / Время',
        notes: 'Комментарий',
        status: 'Статус',
      },
      servicesUi: {
        addTitle: 'Добавить новую услугу',
        editTitle: 'Редактировать услугу',
        priceKgs: 'Цена (KGS)',
        durationMin: 'Длительность (мин)',
        category: 'Категория',
        pricePrefix: 'Добавить префикс «от»',
        featured: 'Выделить в основном списке',
        titleField: 'Название услуги',
        shortDescField: 'Краткое описание',
        fullDescField: 'Подробное описание',
        warrantyField: 'Гарантия',
      },
      doctorsUi: {
        addTitle: 'Добавить врача',
        editTitle: 'Редактировать профиль врача',
        fullName: 'ФИО врача',
        experienceYears: 'Стаж (лет)',
        photoUrl: 'Ссылка на фото',
        specialty: 'Специализация',
        education: 'Образование',
        bio: 'Краткая биография',
      },
      reviewsUi: {
        addTitle: 'Добавить отзыв',
        patientName: 'Имя пациента',
        rating: 'Оценка (1–5)',
        status: 'Статус',
        pending: 'На проверке',
        approved: 'Опубликован',
        hidden: 'Скрыт',
        approveBtn: 'Опубликовать',
        hideBtn: 'Скрыть',
      },
      galleryUi: {
        addTitle: 'Добавить фото в галерею',
        category: 'Категория',
        imageUrl: 'URL изображения',
        consent: 'Получено согласие пациента',
        titleField: 'Заголовок',
        captionField: 'Описание',
      },
      clinicUi: {
        saveSettings: 'Сохранить информацию',
        clinicName: 'Название клиники',
        phone: 'Телефон',
        whatsapp: 'WhatsApp (996...)',
        email: 'Email',
        lat: 'Широта (Lat)',
        lng: 'Долгота (Lng)',
        yearsExperience: 'Лет опыта',
        patientsServed: 'Пациентов обслужено',
        specialistsCount: 'Количество врачей',
        satisfactionRate: 'Доверие (%)',
        tagline: 'Главный слоган',
        heroSubtitle: 'Описание на главном экране',
        aboutText: 'Подробно о клинике',
        mission: 'Миссия клиники',
        values: 'Ценности',
        address: 'Адрес',
        workingHours: 'График работы',
        instagramUrl: 'Ссылка Instagram',
        facebookUrl: 'Ссылка Facebook',
        telegramUrl: 'Ссылка Telegram',
      },
    },
  },
  en: {
    nav: {
      services: 'Services',
      doctors: 'Doctors',
      prices: 'Pricing',
      gallery: 'Gallery',
      contact: 'Contact',
      bookNow: 'Book Visit',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'International Standard Dental Clinic',
      ctaBook: 'Book an Appointment',
      ctaServices: 'Our Services',
      scrollHint: 'Scroll to explore',
      advantagesTitle: 'Why Patients Choose Us',
      advantages: [
        {
          title: '3D Digital Diagnostics',
          desc: 'Precision CBCT tomography and microscopic treatment planning.',
        },
        {
          title: 'Pain-Free Protocols',
          desc: 'Gentle modern anesthesia and anxiety-free patient care.',
        },
        {
          title: 'European Sterilization',
          desc: '5-stage Class-B autoclave sterilization for every instrument.',
        },
        {
          title: 'Written Warranty',
          desc: 'Official long-term warranty on fillings, implants, and veneers.',
        },
      ],
      stats: {
        years: 'Years Experience',
        patients: 'Happy Patients',
        specialists: 'Board Specialists',
        satisfaction: 'Patient Satisfaction',
      },
    },
    about: {
      kicker: 'About the Clinic',
      title: 'A calm architectural space dedicated to lifelong oral health',
      missionTitle: 'Our Mission',
      valuesTitle: 'Core Values',
      pillars: [
        {
          title: 'Specialist Clinical Team',
          desc: 'Internationally trained implantologists, orthodontists, endodontists, and pediatric dentists.',
        },
        {
          title: 'Next-Generation Equipment',
          desc: 'German and Swiss 3D scanners, Carl Zeiss microscopes, and AirFlow prophylaxis systems.',
        },
        {
          title: 'Serene, Hygienic Suites',
          desc: 'Bright private treatment suites designed for calm comfort and hospital-grade cleanliness.',
        },
      ],
    },
    services: {
      kicker: 'Dental Services',
      title: 'Comprehensive Clinical & Aesthetic Care',
      subtitle: 'From preventive checkups and ultrasonic hygiene to Swiss implants and bespoke porcelain veneers.',
      allCategories: 'All',
      categories: {
        diagnostics: 'Diagnostics',
        hygiene: 'Hygiene & Whitening',
        therapy: 'Restorative Care',
        implantology: 'Implants & Surgery',
        orthodontics: 'Orthodontics',
        pediatric: 'Pediatric Dentistry',
        aesthetics: 'Crowns & Veneers',
      },
      durationLabel: 'Duration',
      minutesUnit: 'min',
      warrantyLabel: 'Warranty',
      fromPrefix: 'from',
      currency: 'KGS',
      bookService: 'Book This Service',
      detailsBtn: 'Details',
      closeModal: 'Close',
    },
    doctors: {
      kicker: 'Medical Team',
      title: 'Meet Our Dental Specialists',
      subtitle: 'Evidence-based clinical protocols delivered with warmth and personalized attention.',
      experienceLabel: 'Experience',
      yearsUnit: 'yrs',
      educationLabel: 'Education & Credentials',
      bookConsultation: 'Book Consultation',
    },
    prices: {
      kicker: 'Transparent Fee Schedule',
      title: 'Treatment Pricing',
      subtitle: 'All fees are listed in Kyrgyz Som (KGS). Every patient receives a clear written treatment plan upfront.',
      searchPlaceholder: 'Search procedures...',
      colService: 'Procedure',
      colCategory: 'Department',
      colDuration: 'Time',
      colWarranty: 'Warranty',
      colPrice: 'Fee (KGS)',
      colAction: 'Action',
      bookBtn: 'Book',
      noResults: 'No procedures match your search.',
      note: 'Listed prices represent standard base rates. Exact fees are finalized after consultation and 3D imaging.',
    },
    booking: {
      kicker: 'Online Scheduling',
      title: 'Book Your Appointment Online',
      subtitle: 'Reserve your preferred date and time from home. Our patient coordinator will confirm within 15 minutes.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Aigerim Asanova',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '+996 555 123 456',
      serviceLabel: 'Select Service *',
      servicePlaceholder: 'Choose a dental service',
      dateLabel: 'Preferred Date *',
      timeLabel: 'Preferred Time *',
      notesLabel: 'Additional Message',
      notesPlaceholder: 'Share any symptoms, questions, or scheduling preferences...',
      submitBtn: 'Book Appointment',
      submittingBtn: 'Submitting...',
      successTitle: 'Your appointment request has been received!',
      successMessage: 'Our care coordinator will contact you shortly on the provided number to confirm your visit.',
      refCodeLabel: 'Booking Reference',
      newBookingBtn: 'Book Another Visit',
      whatsappConfirmBtn: 'Confirm via WhatsApp',
      errors: {
        nameRequired: 'Please enter your full name (at least 2 characters).',
        phoneInvalid: 'Please enter a valid phone number (e.g. +996 555 123 456).',
        serviceRequired: 'Please select a dental service.',
        dateRequired: 'Please select an appointment date.',
        datePast: 'Please select today or a future date.',
        timeRequired: 'Please choose an appointment time slot.',
        submitFailed: 'Could not submit booking. Please try again.',
      },
    },
    reviews: {
      kicker: 'Patient Testimonials',
      title: 'Trusted by Patients Across Bishkek',
      subtitle: 'Verified feedback from patients treated at our clinic.',
      leaveReviewBtn: 'Leave a Review',
      ratingOutOf: 'out of 5',
      modalTitle: 'Share Your Clinic Experience',
      modalSubtitle: 'Your review will be published once approved by our team.',
      yourName: 'Your Name',
      treatmentName: 'Treatment Received',
      ratingLabel: 'Rating (1–5)',
      commentLabel: 'Your Review',
      submitReview: 'Submit Review',
      reviewSubmittedTitle: 'Thank you! Your review has been submitted.',
      reviewSubmittedBody: 'It will appear on the website after moderation.',
      closeBtn: 'Close',
      validationError: 'Please enter your name and review comment.',
    },
    gallery: {
      kicker: 'Photo Gallery',
      title: 'Inside Aiva Dental & Clinical Results',
      subtitle: 'Explore our treatment suites, specialists in action, digital equipment, and real patient outcomes.',
      all: 'All',
      categories: {
        interior: 'Clinic Interior',
        doctors: 'Doctors in Action',
        equipment: 'Medical Equipment',
        before_after: 'Before & After',
      },
      consentBadge: 'Shared with patient consent',
      closeLightbox: 'Close preview',
    },
    contact: {
      kicker: 'Contact & Location',
      title: 'Visit or Message Our Clinic',
      subtitle: 'Call directly, chat via WhatsApp, or get step-by-step directions on Google Maps.',
      addressLabel: 'Clinic Address',
      phoneLabel: 'Phone',
      hoursLabel: 'Working Hours',
      emailLabel: 'Email',
      whatsappBtn: 'Chat on WhatsApp',
      callBtn: 'Call Clinic',
      directionsBtn: 'Get Directions',
      socialsLabel: 'Social Channels',
      mapLoading: 'Loading interactive map...',
      mapMissingKey: 'Google Maps API key is not configured.',
    },
    footer: {
      rights: 'All rights reserved.',
      navigationTitle: 'Navigation',
      contactTitle: 'Contact',
      languageTitle: 'Language',
      adminAccess: 'Admin Portal',
    },
    admin: {
      title: 'Clinic Administration Console',
      backToSite: 'Back to Website',
      signInTitle: 'Administrator Sign In',
      signInSubtitle: 'Sign in with your authorized Google account to manage services, KGS pricing, doctors, reviews, and bookings.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      unauthorizedTitle: 'Access Restricted',
      unauthorizedBody: 'This Google account is not registered as a clinic administrator.',
      signedInAs: 'Signed in as:',
      tabs: {
        appointments: 'Appointments',
        services: 'Services & Prices',
        doctors: 'Doctors',
        reviews: 'Reviews',
        gallery: 'Gallery',
        clinic: 'Clinic Info',
      },
      seedTitle: 'Initialize Default Clinic Data',
      seedDesc: 'Populate Firestore with all 10 dental services, doctors, reviews, gallery items, and clinic info.',
      seedBtn: 'Seed Database',
      seeding: 'Seeding...',
      seedSuccess: 'Default clinic data saved to Firestore!',
      common: {
        add: 'Add',
        edit: 'Edit',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        confirmDelete: 'Confirm permanent deletion?',
        loading: 'Loading...',
        empty: 'No records yet.',
        kgLabel: 'Kyrgyz (KG)',
        ruLabel: 'Russian (RU)',
        enLabel: 'English (EN)',
        savedNotice: 'Changes saved!',
      },
      appointmentsUi: {
        all: 'All',
        pending: 'Pending',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled',
        patient: 'Patient',
        service: 'Service',
        dateTime: 'Date / Time',
        notes: 'Notes',
        status: 'Status',
      },
      servicesUi: {
        addTitle: 'Add Dental Service',
        editTitle: 'Edit Dental Service',
        priceKgs: 'Price (KGS)',
        durationMin: 'Duration (min)',
        category: 'Category',
        pricePrefix: 'Show "from" prefix',
        featured: 'Highlight as featured',
        titleField: 'Service Title',
        shortDescField: 'Short Summary',
        fullDescField: 'Full Description',
        warrantyField: 'Warranty',
      },
      doctorsUi: {
        addTitle: 'Add Specialist',
        editTitle: 'Edit Specialist',
        fullName: 'Full Name',
        experienceYears: 'Experience (years)',
        photoUrl: 'Photo URL',
        specialty: 'Specialty',
        education: 'Education',
        bio: 'Biography',
      },
      reviewsUi: {
        addTitle: 'Add Review',
        patientName: 'Patient Name',
        rating: 'Rating (1–5)',
        status: 'Status',
        pending: 'Pending',
        approved: 'Approved',
        hidden: 'Hidden',
        approveBtn: 'Approve',
        hideBtn: 'Hide',
      },
      galleryUi: {
        addTitle: 'Add Gallery Photo',
        category: 'Category',
        imageUrl: 'Image URL',
        consent: 'Patient consent obtained',
        titleField: 'Photo Title',
        captionField: 'Caption',
      },
      clinicUi: {
        saveSettings: 'Save Clinic Info',
        clinicName: 'Clinic Name',
        phone: 'Phone Number',
        whatsapp: 'WhatsApp Number (996...)',
        email: 'Email',
        lat: 'Latitude',
        lng: 'Longitude',
        yearsExperience: 'Years Experience',
        patientsServed: 'Patients Served',
        specialistsCount: 'Specialists Count',
        satisfactionRate: 'Satisfaction Rate (%)',
        tagline: 'Hero Slogan',
        heroSubtitle: 'Hero Subtitle',
        aboutText: 'About Clinic Text',
        mission: 'Mission',
        values: 'Values',
        address: 'Address',
        workingHours: 'Working Hours',
        instagramUrl: 'Instagram URL',
        facebookUrl: 'Facebook URL',
        telegramUrl: 'Telegram URL',
      },
    },
  },
};
