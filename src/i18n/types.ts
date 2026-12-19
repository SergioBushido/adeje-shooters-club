export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    pages: {
      home: { title: string; description: string };
      join: { title: string; description: string };
      extreme: { title: string; description: string };
      gallery: { title: string; description: string };
      club: { title: string; description: string };
      contact: { title: string; description: string };
      legal: { title: string; description: string };
    };
  };
  nav: {
    home: string;
    join: string;
    extreme: string;
    gallery: string;
    club: string;
    contact: string;
    ctaJoin: string;
    menuLabel: string;
    languageLabel: string;
    themeToggleLabel: string;
  };
  home: {
    badge: string;
    heroTitle: string;
    heroHighlight: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    video: {
      badge: string;
      soundOn: string;
      soundOff: string;
      expand: string;
      collapse: string;
    };
    stats: { value: string; label: string }[];
    whyTitle: string;
    whySubtitle: string;
    whyCards: { title: string; text: string; icon: 'shield' | 'globe' | 'trophy' | 'target' }[];
    profilesTitle: string;
    profilesSubtitle: string;
    profiles: {
      tag: string;
      title: string;
      text: string;
      cta: string;
      href: 'hazte-socio' | 'extreme-adeje-shooters' | 'contacto';
    }[];
    extremeBanner: {
      badge: string;
      title: string;
      subtitle: string;
      highlights: string[];
      cta: string;
    };
    galleryPreview: {
      title: string;
      subtitle: string;
      cta: string;
    };
    sponsorsTitle: string;
    sponsorsSubtitle: string;
    finalCta: {
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
  };
  join: {
    badge: string;
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefits: { title: string; text: string }[];
    stepsTitle: string;
    stepsSubtitle: string;
    steps: { number: string; title: string; text: string; note?: string }[];
    requirementsBox: {
      title: string;
      licenseTitle: string;
      licensePoints: string[];
      ipscTitle: string;
      ipscPoints: string[];
    };
    feesBox: {
      title: string;
      text: string;
      bullets: string[];
      cta: string;
    };
    rangeNote: {
      title: string;
      text: string;
    };
    faqTitle: string;
    faqs: { q: string; a: string }[];
    formSectionTitle: string;
    formSectionSubtitle: string;
  };
  extreme: {
    badge: string;
    title: string;
    subtitle: string;
    upcomingTag: string;
    upcomingNote: string;
    ctaNotify: string;
    ctaPastResults: string;
    specsLabels: {
      dates: string;
      level: string;
      stages: string;
      minRounds: string;
      fee: string;
      warmup: string;
    };
    divisionsTitle: string;
    divisionsSubtitle: string;
    divisionGroups: {
      handgun: string;
      pcc: string;
      miniRifle: string;
    };
    rulesAlertTitle: string;
    rulesAlertPoints: string[];
    ammoWarningTitle: string;
    ammoWarningText: string;
    ammoCalibers: string;
    logisticsTitle: string;
    logisticsSubtitle: string;
    logisticsCards: { title: string; text: string }[];
    archiveTitle: string;
    archiveSubtitle: string;
    archiveRegisterLabel: string;
    archivePhotosLabel: string;
    postersTitle: string;
    postersSubtitle: string;
    viewPosterLabel: string;
    sponsorsTitle: string;
    sponsorCtaTitle: string;
    sponsorCtaText: string;
    sponsorCtaButton: string;
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      'extreme-v': string;
      'extreme-iv': string;
      'extreme-iii': string;
      'open-ii': string;
      club: string;
      training: string;
      instagram: string;
    };
    albumsTitle: string;
    albumsSubtitle: string;
    openAlbum: string;
    instagramCta: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  club: {
    badge: string;
    title: string;
    subtitle: string;
    aboutTitle: string;
    aboutParagraphs: string[];
    disciplinesTitle: string;
    disciplines: { title: string; text: string }[];
    achievementsTitle: string;
    achievementsSubtitle: string;
    achievements: { year: string; event: string; detail: string }[];
    trainingTitle: string;
    trainingText: string;
    trainingCta: string;
    rulesTitle: string;
    rulesSubtitle: string;
    rangeTitle: string;
    rangeText: string;
    rangeMapsCta: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    directTitle: string;
    emailLabel: string;
    trainingEmailLabel: string;
    socialLabel: string;
    locationTitle: string;
    locationNote: string;
    parkingLabel: string;
    openMaps: string;
  };
  form: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    languageLabel: string;
    topicLabel: string;
    topics: {
      joinBeginner: string;
      joinLicensed: string;
      ipscCourse: string;
      extremeMatch: string;
      sponsorship: string;
      other: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    privacyText: string;
    privacyLinkText: string;
    submitButton: string;
    sendingText: string;
    successTitle: string;
    successText: string;
    mailtoFallbackText: string;
    mailtoOpenButton: string;
    errorText: string;
  };
  legal: {
    title: string;
    subtitle: string;
    noticeTitle: string;
    noticeText: string;
    privacyTitle: string;
    privacyText: string;
    cookiesTitle: string;
    cookiesText: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    legalLink: string;
    rights: string;
    federatedNote: string;
  };
}
