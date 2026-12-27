/**
 * Modular Public Hospital Website Configuration.
 * Swap this single config file + images in /public/assets/ to launch a white-label
 * bilingual website for any Ayurvedic hospital or dispensary client.
 */
export interface BranchScheduleRule {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  days: number[];
  /** Minutes since midnight in hospital local timezone */
  openMin: number;
  closeMin: number;
  schemaDays: string[];
  opens: string;
  closes: string;
}

export interface PanchakarmaPackage {
  id: string;
  code: string;
  durationEn: string;
  durationSi: string;
  formatEn: string;
  formatSi: string;
  titleEn: string;
  titleSi: string;
  subtitleEn: string;
  subtitleSi: string;
  priceNoteEn: string;
  priceNoteSi: string;
  idealForEn: string;
  idealForSi: string;
  includesEn: string[];
  includesSi: string[];
  scheduleSummaryEn: string;
  scheduleSummarySi: string;
  featured?: boolean;
}

export type ProductCategory = 'immunity' | 'oils' | 'powders' | 'decoctions';

export interface HerbalProduct {
  id: string;
  sku: string;
  category: ProductCategory;
  nameEn: string;
  nameSi: string;
  unitEn: string;
  unitSi: string;
  priceLabelEn: string;
  priceLabelSi: string;
  image: string;
  shortDescEn: string;
  shortDescSi: string;
  ingredientsEn: string[];
  usageEn: string;
  usageSi: string;
  featured?: boolean;
}

export interface ServiceLandingPage {
  slug: 'panchakarma-matara' | 'orthopedic-ayurveda' | 'katuwana-dispensary';
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrowEn: string;
  eyebrowSi: string;
  titleEn: string;
  titleSi: string;
  leadEn: string;
  leadSi: string;
  heroImage: string;
  heroAltEn: string;
  whatsappPrefillEn: string;
  whatsappPrefillSi: string;
  highlights: Array<{
    titleEn: string;
    titleSi: string;
    descEn: string;
    descSi: string;
  }>;
  processTitleEn: string;
  processTitleSi: string;
  steps: Array<{
    titleEn: string;
    titleSi: string;
    descEn: string;
    descSi: string;
  }>;
  showPackages?: boolean;
  branchIndex?: number;
  locationImage?: string;
  faqs: Array<{
    qEn: string;
    qSi: string;
    aEn: string;
    aSi: string;
  }>;
}

export const HOSPITAL_SITE = {
  siteUrl: 'https://sithsuwa.com',
  timezone: 'Asia/Colombo',
  nameEn: 'Sithsuwa Gampaha Siddhayurveda Hospital',
  nameSi: 'සිත්සුව ගම්පහ සිද්ධායුර්වේද රෝහල',
  shortEn: 'Gampaha Siddhayurveda Dispensary & Hospital',
  taglineEn: 'To Get Well and Heal the Mind',
  taglineSi: 'ගතේ සුවය ලැබ... සිත් සුවය වැඩුමට...',
  heritageEn: 'Generations of trusted Gampaha Siddhayurveda care in Southern Sri Lanka',
  heritageSi: 'පරම්පරා ගණනාවක් පුරා දකුණු ලකේ විශ්වාසනීය ගම්පහ සිද්ධායුර්වේද වෛද්‍ය සේවාව',
  registrationNo: 'REG NO. MTR/1/9516',
  phoneDisplay: '+94 71 830 1571',
  phoneHref: 'tel:+94718301571',
  whatsappDigits: '94718301571',
  whatsappMessageEn: 'Hello Sithsuwa Hospital, I would like to inquire about clinic hours and consultations.',
  whatsappMessageSi: 'ආයුබෝවන් සිත්සුව රෝහල, වෛද්‍ය උපදේශන සහ වේලාවන් පිළිබඳ විමසීමට අවශ්‍යයි.',
  email: 'info@sithsuwa.com',
  facebookUrl: 'https://www.facebook.com/sithsuwa2025',
  badgeLogo: '/assets/sithsuwa-badge.png',
  emblemLogo: '/assets/letterhead-emblem.png',
  heroImage: '/assets/hero-sanctuary.jpg',
  panchakarmaHeroImage: '/assets/panchakarma-shirodhara.jpg',
  seoDescriptionEn:
    'Trusted Gampaha Siddhayurveda Hospital in Matara and Katuwana offering orthopedic bone-setting, Panchakarma therapy packages, inpatient residential care, and classical herbal formulations.',
  seoKeywords: [
    'Sithsuwa',
    'Sithsuwa Hospital',
    'Ayurveda hospital Matara',
    'Gampaha Siddhayurveda Matara',
    'Panchakarma Matara',
    'Panchakarma packages Sri Lanka',
    'Ayurveda bone setting Matara',
    'Katuwana Ayurveda dispensary',
    'Prathishakthi Peyawa',
    'Siddhayurveda Sri Lanka',
  ],
  branches: [
    {
      code: 'Matara',
      titleEn: 'Matara Main Hospital & Inpatient Unit',
      titleSi: 'මාතර ප්‍රධාන රෝහල සහ නේවාසික ප්‍රතිකාර ඒකකය',
      image: '/assets/branch-matara.jpg',
      secondaryImage: '/assets/branch-matara-facade.jpg',
      secondaryCaptionEn: 'Matara Main Hospital · Reception & Inpatient Facade',
      secondaryCaptionSi: 'මාතර ප්‍රධාන රෝහල · පිළිගැනීමේ සහ නේවාසික පිවිසුම',
      addressEn: 'No. 45, Elawella Road, Matara 81000, Sri Lanka',
      streetAddress: 'No. 45, Elawella Road',
      addressLocality: 'Matara',
      addressRegion: 'Southern Province',
      postalCode: '81000',
      addressSi: 'නො. 45, ඇළවේල්ල පාර, මාතර',
      hoursEn: 'Mon - Fri & Sun: 8:00 AM - 8:00 PM · Sat: 6:00 PM - 8:00 PM',
      hoursSi: 'සඳුදා - සිකුරාදා සහ ඉරිදා: පෙ.ව. 8.00 - ප.ව. 8.00 · සෙනසුරාදා: ප.ව. 6.00 - 8.00',
      noteEn: 'OPD, Dedicated Panchakarma Suite & Residential Patient Rooms · Closed on Poya Days',
      noteSi: 'බාහිර රෝගී ප්‍රතිකාර, පංචකර්ම ඒකකය සහ නේවාසික කාමර පහසුකම් · පොහොය දින වසා ඇත',
      mapQuery: '45+Elawella+Rd,+Matara,+Sri+Lanka',
      schedule: [
        {
          days: [0, 1, 2, 3, 4, 5],
          openMin: 8 * 60,
          closeMin: 20 * 60,
          schemaDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '20:00',
        },
        {
          days: [6],
          openMin: 18 * 60,
          closeMin: 20 * 60,
          schemaDays: ['Saturday'],
          opens: '18:00',
          closes: '20:00',
        },
      ] as BranchScheduleRule[],
    },
    {
      code: 'Katuwana',
      titleEn: 'Katuwana Outpatient Dispensary',
      titleSi: 'කටුවන බාහිර රෝගී ප්‍රතිකාර අංශය',
      image: '/assets/branch-katuwana.jpg',
      secondaryImage: '/assets/branch-katuwana-interior.jpg',
      secondaryCaptionEn: 'Katuwana Dispensary · Waiting Lounge & Herbal Counter',
      secondaryCaptionSi: 'කටුවන බෙහෙත් ශාලාව · රැඳී සිටීමේ ශාලාව සහ ඖෂධ කවුළුව',
      addressEn: 'Middeniya Road, Katuwana, Sri Lanka',
      streetAddress: 'Middeniya Road',
      addressLocality: 'Katuwana',
      addressRegion: 'Southern Province',
      postalCode: '82500',
      addressSi: 'මිද්දෙණිය පාර, කටුවන',
      hoursEn: 'Monday, Wednesday & Saturday: 8:00 AM - 6:00 PM',
      hoursSi: 'සඳුදා, බදාදා සහ සෙනසුරාදා: පෙ.ව. 8.00 - ප.ව. 6.00',
      noteEn: 'Outpatient Consultations & Traditional Herbal Dispensary · Closed on Poya Days',
      noteSi: 'බාහිර රෝගී උපදේශන සහ සාම්ප්‍රදායික ඖෂධ බෙහෙත් ශාලාව · පොහොය දින වසා ඇත',
      mapQuery: 'Middeniya+Road,+Katuwana,+Sri+Lanka',
      schedule: [
        {
          days: [1, 3, 6],
          openMin: 8 * 60,
          closeMin: 18 * 60,
          schemaDays: ['Monday', 'Wednesday', 'Saturday'],
          opens: '08:00',
          closes: '18:00',
        },
      ] as BranchScheduleRule[],
    },
  ],
  doctors: [
    {
      nameEn: 'Dr. Ajith Upali Ranaweera',
      nameSi: 'වෛද්‍ය අජිත් උපාලි රණවීර',
      photo: '/assets/doctor-ajith.jpg',
      roleEn: 'Consultant Physician & Traditional Practitioner',
      roleSi: 'පාරම්පරික හා උපාධිධාරී විශේෂඥ ආයුර්වේද වෛද්‍ය',
      qualification: 'D.S.A.M.S. (University of Kelaniya)',
      focusEn: 'Orthopedic fractures, bone-setting, spinal & sciatica rehabilitation, inpatient Panchakarma care.',
      focusSi: 'කැඩුම් බිඳුම්, අස්ථි හා කොඳු ඇට පෙළ ආශ්‍රිත රෝග, ස්නායු හා පංචකර්ම නේවාසික ප්‍රතිකාර.',
    },
    {
      nameEn: 'Dr. D. P. L. N. Nimalsooriya',
      nameSi: 'වෛද්‍ය ඩී. පී. ලක්ෂ්මි එන්. නිමල්සූරිය',
      photo: '/assets/doctor-lakshmi.jpg',
      roleEn: 'Consultant Physician',
      roleSi: 'උපාධිධාරී ආයුර්වේද වෛද්‍ය',
      qualification: 'D.S.A.M.S. (University of Kelaniya)',
      focusEn: 'Fertility & maternal care, sciatica & cervical spondylosis, pediatric & systemic Siddhayurveda treatment.',
      focusSi: 'දරුඵල ප්‍රමාදය, කාන්තා හා ළමා රෝග, සන්ධි වාත හා සර්වාංග රෝග ප්‍රතිකාර.',
    },
  ],
  specialties: [
    {
      en: 'Fractures, Bone Setting & Orthopedics',
      si: 'කැඩුම් බිඳුම් සහ විකලාංග රෝග',
      image: '/assets/treatment-bone-setting.jpg',
      descEn: 'Traditional immobilization, Paththu herbal pastes, Thavili & post-surgical knee/lumbar rehabilitation.',
      descSi: 'සාම්ප්‍රදායික පත්තු, තැවිලි සහ අස්ථි සැකසීමේ විශේෂ ප්‍රතිකාර.',
    },
    {
      en: 'Complete Panchakarma Suite',
      si: 'සියලුම පංචකර්ම ප්‍රතිකාර',
      image: '/assets/panchakarma-shirodhara.jpg',
      descEn: 'Kati Wasthi, Shirodhara, Sweda herbal steam baths, Nasya Karma & Taila Abhyanga therapy.',
      descSi: 'කටි වස්ති, ශිරෝධාරා, ස්වේද කර්ම (වාෂ්ප ස්නානය), නශ්‍ය කර්ම සහ තෛල අභ්‍යංග.',
    },
    {
      en: 'Residential Inpatient Unit (Matara)',
      si: 'නේවාසික ප්‍රතිකාර ඒකකය (මාතර)',
      image: '/assets/treatment-inpatient.jpg',
      descEn: 'Peaceful residential patient rooms with Pathya herbal meals and supervised morning & evening therapies.',
      descSi: 'පත්‍ය ආහාර සහිත සුවපහසු නේවාසික කාමර හා උදේ සවස විශේෂ ප්‍රතිකාර.',
    },
    {
      en: 'Sciatica, Joint Vata & Neurological Care',
      si: 'සන්ධිගත වාත, ස්නායු හා අංශභාග රෝග',
      image: '/assets/treatment-sciatica.jpg',
      descEn: 'Structured multi-week courses for lumbar sciatica, cervical spondylosis, arthritis & hemiplegia.',
      descSi: 'කොඳු ඇට පෙළේ වේදනා, සන්ධි වාත, රක්තවාත සහ අංශභාග පුනරුත්ථාපන ප්‍රතිකාර.',
    },
    {
      en: 'Sinusitis, Asthma, Skin & Digestive Care',
      si: 'පීනස, හතිය, කුෂ්ඨ, අර්ශස් සහ ගැස්ට්‍රයිටිස්',
      image: '/assets/treatment-herbs-dispensary.jpg',
      descEn: 'Authentic classical Kashaya, Churna, Arishta & Guggulu formulations dispensed fresh.',
      descSi: 'පීනස, හතිය, චර්ම රෝග, අර්ශස්, අම්ලපිත්ත සහ කොලෙස්ටරෝල් සඳහා ඖෂධීය ප්‍රතිකාර.',
    },
    {
      en: 'Fertility & Pediatric Siddhayurveda',
      si: 'දරුඵල ප්‍රමාදය සහ ළමා රෝග',
      image: '/assets/treatment-fertility.jpg',
      descEn: 'Gentle, time-tested Gampaha Siddhayurveda care for delayed conception and childhood wellness.',
      descSi: 'දරුඵල ප්‍රමාදය සහ ළමා රෝග සඳහා විශේෂඥ ආයුර්වේද වෛද්‍ය උපදේශන.',
    },
  ],
  panchakarmaPackages: [
    {
      id: 'reset-3',
      code: 'PK-03',
      durationEn: '3 Days',
      durationSi: 'දින 3',
      formatEn: 'Outpatient',
      formatSi: 'බාහිර ප්‍රතිකාර',
      titleEn: 'Calm & Stress Reset',
      titleSi: 'මානසික සහ ශාරීරික සුවතාව',
      subtitleEn: 'Gentle introduction to authentic oil and steam restoration.',
      subtitleSi: 'සාම්ප්‍රදායික තෛල සහ වාෂ්ප ස්නාන ප්‍රතිකාර මාලාව.',
      priceNoteEn: 'Custom quote after consultation',
      priceNoteSi: 'වෛද්‍ය උපදේශනයෙන් පසු ගාස්තු දැනුම් දෙනු ලැබේ',
      idealForEn: 'Fatigue, poor sleep, neck tension, and working professionals seeking calm.',
      idealForSi: 'වෙහෙස, නින්ද නොයාම, ගෙල වේදනාව සහ මානසික ආතතිය සඳහා.',
      includesEn: [
        'Physician consultation & Prakriti assessment',
        'Daily Taila Abhyanga herbal oil therapy',
        'Sweda herbal steam bath sessions',
        'One soothing Shirodhara session',
        'Take-home herbal tea & rest guidance',
      ],
      includesSi: [
        'වෛද්‍ය පරීක්ෂාව සහ ප්‍රකෘති හඳුනාගැනීම',
        'දෛනික තෛල අභ්‍යංග ප්‍රතිකාරය',
        'ස්වේද කර්ම (ඖෂධීය වාෂ්ප ස්නානය)',
        'ශිරෝධාරා ප්‍රතිකාර සැසියක්',
        'ඖෂධීය පාන සහ විවේක උපදෙස්',
      ],
      scheduleSummaryEn: 'One 90-minute morning or afternoon therapy block each day at Matara.',
      scheduleSummarySi: 'දිනකට මිනිත්තු 90 ක ප්‍රතිකාර සැසියක් (මාතර ප්‍රධාන රෝහලේදී).',
    },
    {
      id: 'rejuvenate-7',
      code: 'PK-07',
      durationEn: '7 Days',
      durationSi: 'දින 7',
      formatEn: 'Outpatient or Inpatient',
      formatSi: 'බාහිර හෝ නේවාසික',
      titleEn: 'Deep Cleansing & Rejuvenation',
      titleSi: 'ගැඹුරු ශෝධන සහ පුනර්ජීවන',
      subtitleEn: 'A balanced week-long classical therapy plan for vitality and balance.',
      subtitleSi: 'සතියක් පුරා ක්‍රමානුකූලව සිදුකරන ශරීර ශෝධන ප්‍රතිකාර මාලාව.',
      priceNoteEn: 'Custom quote after consultation',
      priceNoteSi: 'වෛද්‍ය උපදේශනයෙන් පසු ගාස්තු දැනුම් දෙනු ලැබේ',
      idealForEn: 'Chronic stiffness, sinus congestion, digestive sluggishness, and recovery.',
      idealForSi: 'පීනස, සන්ධි තද ගතිය, ආහාර ජීර්ණ අපහසුතා සහ සුවපත් වීම සඳහා.',
      includesEn: [
        'Detailed physician intake & daily progress review',
        'Taila Abhyanga & Sweda herbal steam series',
        'Shirodhara or Nasya Karma as prescribed',
        'Freshly prepared Kashaya & herbal decoctions',
        'Pathya meal plan (meals included for inpatient)',
      ],
      includesSi: [
        'පූර්ණ වෛද්‍ය පරීක්ෂාව සහ දෛනික ප්‍රගති නිරීක්ෂණය',
        'තෛල අභ්‍යංග සහ ස්වේද වාෂ්ප ස්නාන මාලාව',
        'ශිරෝධාරා හෝ නශ්‍ය කර්ම ප්‍රතිකාර',
        'නැවුම් කෂාය සහ ඖෂධීය පාන',
        'පත්‍ය ආහාර සැලැස්ම (නේවාසික රෝගීන්ට ආහාර ඇතුළත්)',
      ],
      scheduleSummaryEn: 'Morning therapy session daily with optional quiet inpatient stay.',
      scheduleSummarySi: 'දිනපතා උදෑසන ප්‍රතිකාර සැසියක් සහ අවශ්‍ය නම් නේවාසික නවාතැන්.',
      featured: true,
    },
    {
      id: 'mobility-14',
      code: 'PK-14',
      durationEn: '14 Days',
      durationSi: 'දින 14',
      formatEn: 'Inpatient Recommended',
      formatSi: 'නේවාසික ප්‍රතිකාර සුදුසුයි',
      titleEn: 'Spine, Sciatica & Mobility Care',
      titleSi: 'කොඳු ඇට පෙළ සහ සන්ධි සුවතාව',
      subtitleEn: 'Targeted two-week orthopedic and neuromuscular rehabilitation.',
      subtitleSi: 'සති දෙකක ඉලක්කගත අස්ථි, සන්ධි සහ ස්නායු පුනරුත්ථාපන මාලාව.',
      priceNoteEn: 'Custom quote after consultation',
      priceNoteSi: 'වෛද්‍ය උපදේශනයෙන් පසු ගාස්තු දැනුම් දෙනු ලැබේ',
      idealForEn: 'Lumbar sciatica, cervical spondylosis, joint pain, and post-injury stiffness.',
      idealForSi: 'කොන්දේ වේදනාව, සන්ධි වාත, ස්නායු තෙරපුම් සහ අස්ථි ආශ්‍රිත රෝග.',
      includesEn: [
        'X-ray / MRI review by consultant physicians',
        'Kati Wasthi, Greeva Wasthi, or Janu Wasthi',
        'Traditional Paththu herbal pastes & Thavili',
        'Medicated oil Abhyanga & Sweda steam therapy',
        'Residential room with Pathya herbal meals option',
      ],
      includesSi: [
        'X-ray / MRI වාර්තා වෛද්‍ය පරීක්ෂණය',
        'කටි වස්ති, ග්‍රීවා වස්ති හෝ ජානු වස්ති ප්‍රතිකාර',
        'සාම්ප්‍රදායික පත්තු සහ තැවිලි ප්‍රතිකාර',
        'ඖෂධීය තෛල අභ්‍යංග සහ වාෂ්ප ස්නානය',
        'පත්‍ය ආහාර සහිත නේවාසික කාමර පහසුකම්',
      ],
      scheduleSummaryEn: 'Morning and evening supervised sessions with mobility review.',
      scheduleSummarySi: 'උදේ සහ සවස වෛද්‍ය අධීක්ෂණය යටතේ විශේෂ ප්‍රතිකාර.',
    },
    {
      id: 'restoration-21',
      code: 'PK-21',
      durationEn: '21 Days',
      durationSi: 'දින 21',
      formatEn: 'Residential Inpatient',
      formatSi: 'නේවාසික ප්‍රතිකාර',
      titleEn: 'Complete Residential Restoration',
      titleSi: 'පූර්ණ නේවාසික පුනරුත්ථාපන',
      subtitleEn: 'Unhurried three-week sanctuary care supervised morning and evening.',
      subtitleSi: 'සති තුනක් පුරා උදේ සවස පූර්ණ වෛද්‍ය අධීක්ෂණය යටතේ සිදුකරන ප්‍රතිකාර.',
      priceNoteEn: 'Custom quote after consultation',
      priceNoteSi: 'වෛද්‍ය උපදේශනයෙන් පසු ගාස්තු දැනුම් දෙනු ලැබේ',
      idealForEn: 'Long-term neurological recovery, deep burnout, and chronic arthritis care.',
      idealForSi: 'අංශභාග පුනරුත්ථාපනය, දීර්ඝ කාලීන සන්ධි රෝග සහ පූර්ණ සුවය සඳහා.',
      includesEn: [
        'Quiet private residential room at Matara Main Hospital',
        'Daily morning and evening Panchakarma therapies',
        'Freshly prepared Pathya herbal meals throughout stay',
        'Classical internal herbal decoctions & powders',
        'Discharge medical summary & home maintenance plan',
      ],
      includesSi: [
        'මාතර ප්‍රධාන රෝහලේ නිස්කලංක පෞද්ගලික කාමරයක්',
        'දිනපතා උදේ සහ සවස පංචකර්ම ප්‍රතිකාර',
        'නැවුම්ව පිළියෙළ කරන පත්‍ය ආහාර වේල්',
        'සාම්ප්‍රදායික කෂාය සහ ඖෂධ වර්ග',
        'නිවසේදී පිළිපැදිය යුතු සෞඛ්‍ය සැලැස්ම සහ වාර්තාව',
      ],
      scheduleSummaryEn: 'Full residential stay with physician rounds twice daily.',
      scheduleSummarySi: 'දිනපතා දෙවරක් වෛද්‍ය පරීක්ෂාව සහිත සම්පූර්ණ නේවාසික සේවාව.',
    },
  ] as PanchakarmaPackage[],
  featuredProduct: {
    nameEn: 'Prathishakthi Peyawa',
    nameSi: 'ප්‍රතිශක්ති පේයාව',
    image: '/assets/product-prathishakthi.jpg',
    priceLkr: 'Rs. 70 /-',
    descEn:
      "Sithsuwa's signature packaged herbal immunity brew formulated for common cold, fever, headache, cough, throat discomfort, and sinusitis (Peenasa).",
    descSi:
      'සෙම්ප්‍රතිශ්‍යාව, උණ, හිසරදය, කැස්ස, උගුරේ අපහසුතා සහ පීනස සඳහා සිත්සුව විශේෂ ඖෂධීය පානය.',
    ingredientsEn: 'Coriander · Ginger · Thippili · Heen Araththa · Pathpadagam · Vishnukranthiya · Veniwelgeta',
  },
  products: [
    {
      id: 'prathishakthi-peyawa',
      sku: 'SS-001',
      category: 'immunity',
      nameEn: 'Prathishakthi Peyawa',
      nameSi: 'ප්‍රතිශක්ති පේයාව',
      unitEn: 'Per pouch',
      unitSi: 'පැකට්ටුවක මිල',
      priceLabelEn: 'Rs. 70 /-',
      priceLabelSi: 'රු. 70 /-',
      image: '/assets/product-prathishakthi.jpg',
      shortDescEn:
        "Sithsuwa's signature packaged herbal immunity brew for cold, fever, headache, cough, throat discomfort, and sinusitis (Peenasa).",
      shortDescSi:
        'සෙම්ප්‍රතිශ්‍යාව, උණ, හිසරදය, කැස්ස, උගුරේ අපහසුතා සහ පීනස සඳහා සිත්සුව විශේෂ ඖෂධීය පානය.',
      ingredientsEn: ['Coriander', 'Ginger', 'Thippili', 'Heen Araththa', 'Pathpadagam', 'Vishnukranthiya', 'Veniwelgeta'],
      usageEn: 'Simmer one pouch in warm water and drink hot once or twice daily.',
      usageSi: 'පැකට්ටුවක් උණු වතුරේ තම්බා දිනකට වරක් හෝ දෙවරක් උණුසුම්ව පානය කරන්න.',
      featured: true,
    },
    {
      id: 'pinda-thailaya',
      sku: 'SS-002',
      category: 'oils',
      nameEn: 'Classical Pinda Thailaya',
      nameSi: 'පිණ්ඩ තෛලය',
      unitEn: 'Bottle (100 ml / 200 ml)',
      unitSi: 'බෝතලය (100 ml / 200 ml)',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-pinda-oil.jpg',
      shortDescEn:
        'Traditional cooling herbal oil used for soothing joint stiffness, burning sensations, and gentle daily Abhyanga massage.',
      shortDescSi:
        'සන්ධි වේදනා, දැවිල්ල සහ තෛල අභ්‍යංග සම්බාහන සඳහා භාවිත කරන සාම්ප්‍රදායික ඖෂධීය තෛලය.',
      ingredientsEn: ['Sesame oil', 'Manjistha', 'Sariva', 'Beeswax', 'Resin herbs'],
      usageEn: 'Warm slightly and apply externally to affected joints or as advised by physician.',
      usageSi: 'මඳක් රත් කර වෛද්‍ය උපදෙස් අනුව බාහිරව ආලේප කරන්න.',
    },
    {
      id: 'vedana-herbal-balm',
      sku: 'SS-003',
      category: 'oils',
      nameEn: 'Herbal Comfort Balm',
      nameSi: 'ඖෂධීය වේදනා නාශක ආලේපය',
      unitEn: 'Glass jar',
      unitSi: 'වීදුරු බඳුන',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-pain-balm.jpg',
      shortDescEn:
        'Concentrated warming balm prepared with traditional spices and essential botanicals for neck tension, back ache, and fatigue.',
      shortDescSi:
        'ගෙල, කොන්ද සහ මස්පිඬු වේදනා මෙන්ම වෙහෙස සමනය කිරීමට සකස් කළ ඖෂධීය ආලේපය.',
      ingredientsEn: ['Eucalyptus', 'Cinnamon leaf', 'Clove oil', 'Camphor', 'Beeswax'],
      usageEn: 'Massage a small amount gently onto unbroken skin when needed.',
      usageSi: 'අවශ්‍ය විට ස්වල්පයක් ගෙන තුවාල නොවූ සම මත මෘදුව ආලේප කරන්න.',
    },
    {
      id: 'triphala-churna',
      sku: 'SS-004',
      category: 'powders',
      nameEn: 'Triphala Churna',
      nameSi: 'ත්‍රිඵලා චූර්ණය',
      unitEn: 'Herbal pack',
      unitSi: 'ඖෂධ පැකට්ටුව',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-triphala-churna.jpg',
      shortDescEn:
        'Time-honored three-fruit botanical powder supporting healthy digestion, gentle cleansing, and daily balance.',
      shortDescSi:
        'ආහාර ජීර්ණය, ශරීර ශෝධනය සහ දෛනික සෞඛ්‍ය සමතුලිතතාව සඳහා පාරම්පරික ත්‍රිඵලා චූර්ණය.',
      ingredientsEn: ['Nelli (Amla)', 'Aralu (Haritaki)', 'Bulu (Bibhitaki)'],
      usageEn: 'Take as directed by an Ayurvedic physician, usually with warm water.',
      usageSi: 'ආයුර්වේද වෛද්‍ය උපදෙස් අනුව බොහෝ විට උණු වතුර සමඟ ලබාගන්න.',
    },
    {
      id: 'classical-kashaya-pack',
      sku: 'SS-005',
      category: 'decoctions',
      nameEn: 'Prepared Kashaya Decoction Packs',
      nameSi: 'සාම්ප්‍රදායික කෂාය පැකට්',
      unitEn: 'Custom course pack',
      unitSi: 'ප්‍රතිකාර පැකට්ටුව',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-kashaya-pack.jpg',
      shortDescEn:
        'Freshly measured raw herb decoction bundles prepared to order for respiratory, digestive, skin, and joint care.',
      shortDescSi:
        'පීනස, ආහාර ජීර්ණ, චර්ම සහ සන්ධි රෝග සඳහා නැවුම්ව කිරා සකස් කරන කෂාය පැකට්.',
      ingredientsEn: ['Measured roots', 'Medicinal barks', 'Dried stems & seeds'],
      usageEn: 'Boil according to the physician dosage instructions written on your pack.',
      usageSi: 'පැකට්ටුවේ සඳහන් වෛද්‍ය උපදෙස් අනුව කෂාය සාදා පානය කරන්න.',
    },
    {
      id: 'gotukola-herbal-tea',
      sku: 'SS-006',
      category: 'immunity',
      nameEn: 'Gotu Kola & Wellness Infusion',
      nameSi: 'ගොටුකොළ ඖෂධීය තේ පානය',
      unitEn: 'Herbal pouch',
      unitSi: 'ඖෂධ පැකට්ටුව',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-gotukola-tea.jpg',
      shortDescEn:
        'Refreshing caffeine-free botanical leaf infusion supporting calm focus, clarity, and everyday vitality.',
      shortDescSi:
        'නිසල මනසක්, ප්‍රබෝධය සහ දෛනික ජීව ශක්තිය සඳහා කැෆේන් රහිත ඖෂධීය පානය.',
      ingredientsEn: ['Dried Gotu Kola', 'Lemongrass', 'Coriander note'],
      usageEn: 'Steep in freshly boiled water for 5 minutes and enjoy warm.',
      usageSi: 'උතුරන වතුරේ මිනිත්තු 5 ක් තම්බා උණුසුම්ව පානය කරන්න.',
    },
    {
      id: 'kesha-hair-oil',
      sku: 'SS-007',
      category: 'oils',
      nameEn: 'Kesha Botanical Hair Oil',
      nameSi: 'කේශ සංරක්ෂණ ඖෂධීය තෛලය',
      unitEn: 'Bottle (100 ml)',
      unitSi: 'බෝතලය (100 ml)',
      priceLabelEn: 'Ask for price',
      priceLabelSi: 'මිල විමසන්න',
      image: '/assets/product-hair-oil.jpg',
      shortDescEn:
        'Nourishing coconut-based scalp oil infused with cooling Sri Lankan leaves and blossoms for strong, healthy hair.',
      shortDescSi:
        'හිසකෙස් ශක්තිමත් කිරීමට සහ හිස්කබල සිසිල් කිරීමට ස්වාභාවික ශාකසාර යෙදූ තෛලය.',
      ingredientsEn: ['Virgin coconut oil', 'Curry leaves', 'Hibiscus blossom', 'Brahmi'],
      usageEn: 'Massage gently into scalp 30 minutes before bathing, 2 to 3 times weekly.',
      usageSi: 'ස්නානය කිරීමට මිනිත්තු 30 කට පෙර සතියකට දෙතුන් වරක් හිස්කබලේ ආලේප කරන්න.',
    },
  ] as HerbalProduct[],
  faqs: [
    {
      qEn: 'Do I need an appointment before visiting?',
      qSi: 'පැමිණීමට පෙර වේලාවක් වෙන් කරගත යුතුද?',
      aEn: 'Outpatient consultations are generally walk-in during clinic hours. Please call or WhatsApp ahead before traveling from far away or for Panchakarma packages and inpatient admissions.',
      aSi: 'බාහිර රෝගී ප්‍රතිකාර සඳහා සායනික වේලාවන් තුළ පැමිණිය හැක. දුර සිට පැමිණේ නම්, පංචකර්ම පැකේජ හෝ නේවාසික ප්‍රතිකාර සඳහා පෙර දැනුම් දීම වඩාත් සුදුසුය.',
    },
    {
      qEn: 'Do you offer residential inpatient rooms?',
      qSi: 'නේවාසික ප්‍රතිකාර කාමර පහසුකම් තිබේද?',
      aEn: 'Yes. Our Matara Main Hospital offers calm residential inpatient rooms with Pathya herbal meals and supervised morning and evening Panchakarma or orthopedic therapies.',
      aSi: 'ඔව්. මාතර ප්‍රධාන රෝහලේ පත්‍ය ආහාර සහ උදේ සවස විශේෂ ප්‍රතිකාර සහිත සුවපහසු නේවාසික කාමර පහසුකම් පවතී.',
    },
    {
      qEn: 'Should I bring previous X-rays, scans, or medical reports?',
      qSi: 'පැරණි X-ray, ස්කෑන් හෝ වෛද්‍ය වාර්තා රැගෙන ආ යුතුද?',
      aEn: 'Yes, please bring any recent X-rays, lab results, MRI/CT reports, or a list of current medicines so our physicians can plan your care safely.',
      aSi: 'ඔව්. ඔබගේ මෑත කාලීන X-ray, පරීක්ෂණ වාර්තා හෝ දැනට භාවිත කරන ඖෂධ ලැයිස්තුව රැගෙන ඒම නිවැරදි ප්‍රතිකාර සැලසුම් කිරීමට උපකාරී වේ.',
    },
    {
      qEn: 'Are the hospital and dispensary open on Poya Days?',
      qSi: 'පොහොය දිනවල රෝහල විවෘතද?',
      aEn: 'Both Matara Main Hospital and Katuwana Outpatient Dispensary are closed on Full Moon Poya Days. Please call or WhatsApp to confirm if unsure.',
      aSi: 'පුර පසළොස්වක පොහොය දිනවල මාතර සහ කටුවන ශාඛා දෙකම වසා ඇත. වැඩි විස්තර සඳහා දුරකථනයෙන් හෝ WhatsApp මඟින් විමසන්න.',
    },
    {
      qEn: 'Can I purchase herbal medicines and Prathishakthi Peyawa directly?',
      qSi: 'සිත්සුව ඖෂධ සහ ප්‍රතිශක්ති පේයාව කෙලින්ම ලබාගත හැකිද?',
      aEn: 'Yes. Classical Ayurvedic preparations and Prathishakthi Peyawa pouches are available directly from our Matara and Katuwana dispensaries during opening hours.',
      aSi: 'ඔව්. සාම්ප්‍රදායික ආයුර්වේද ඖෂධ සහ ප්‍රතිශක්ති පේයාව මාතර සහ කටුවන ඖෂධශාලා වෙතින් විවෘත වේලාවන්හිදී ලබාගත හැක.',
    },
  ],
  landingPages: {
    'panchakarma-matara': {
      slug: 'panchakarma-matara',
      metaTitle: 'Panchakarma Therapy & Residential Retreat in Matara | Sithsuwa Hospital',
      metaDescription:
        'Doctor-supervised 3, 7, 14, and 21-day Panchakarma therapy packages in Matara, Sri Lanka. Shirodhara, Abhyanga, Kati Basti, Sweda steam baths, and calm residential rooms with Pathya meals.',
      keywords: [
        'Panchakarma Matara',
        'Panchakarma packages Sri Lanka',
        'Shirodhara Matara',
        'Ayurveda residential retreat Matara',
        'Kati Basti Southern Province',
        'Sithsuwa Panchakarma',
      ],
      eyebrowEn: 'Matara Main Hospital · Dedicated Panchakarma Suite',
      eyebrowSi: 'මාතර ප්‍රධාන රෝහල · විශේෂ පංචකර්ම ඒකකය',
      titleEn: 'Authentic Panchakarma Therapy in Matara',
      titleSi: 'මාතර සාම්ප්‍රදායික පංචකර්ම ප්‍රතිකාර ඒකකය',
      leadEn:
        'Physician-guided detoxification, nervous system restoration, and residential healing programs at No. 45, Elawella Road, Matara. Designed for local patients and families abroad arranging trusted care for parents.',
      leadSi:
        'වෛද්‍ය අධීක්ෂණය යටතේ ශරීරය පිරිසිදු කිරීමේ, ස්නායු සුවපත් කිරීමේ සහ නේවාසික පංචකර්ම ප්‍රතිකාර මාලාවන් මාතර ඇළවේල්ල පාරේ ප්‍රධාන රෝහලේදී ලබාගත හැක.',
      heroImage: '/assets/panchakarma-shirodhara.jpg',
      heroAltEn: 'Shirodhara and traditional Panchakarma therapy suite at Sithsuwa Hospital Matara',
      whatsappPrefillEn:
        'Hello Sithsuwa Hospital, I would like to inquire about Panchakarma therapy packages in Matara.',
      whatsappPrefillSi:
        'ආයුබෝවන් සිත්සුව රෝහල, මාතර පංචකර්ම ප්‍රතිකාර පැකේජ පිළිබඳ විස්තර දැනගැනීමට අවශ්‍යයි.',
      highlights: [
        {
          titleEn: 'Senior Physician Supervision',
          titleSi: 'විශේෂඥ වෛද්‍ය අධීක්ෂණය',
          descEn:
            'Every Panchakarma course starts with a full Prakriti and medical assessment by Dr. Ajith Upali Ranaweera or Dr. D. P. L. N. Nimalsooriya.',
          descSi:
            'සෑම පංචකර්ම වැඩසටහනක්ම උපාධිධාරී හා පාරම්පරික වෛද්‍යවරුන්ගේ සෘජු පරීක්ෂාව සහ අධීක්ෂණය යටතේ සිදු කෙරේ.',
        },
        {
          titleEn: 'Outpatient or Residential Stay',
          titleSi: 'බාහිර හෝ නේවාසික ප්‍රතිකාර',
          descEn:
            'Choose daily outpatient visits or stay in calm residential inpatient rooms with freshly prepared Pathya Ayurvedic meals.',
          descSi:
            'දෛනිකව පැමිණ ප්‍රතිකාර ලබාගැනීමට හෝ පත්‍ය ආහාර සහිත සුවපහසු නේවාසික කාමරවල නැවතී ප්‍රතිකාර ලබාගැනීමට පහසුකම් ඇත.',
        },
        {
          titleEn: 'Easy Coordination for Overseas Families',
          titleSi: 'විදේශගත පවුල් සඳහා පහසු සම්බන්ධීකරණය',
          descEn:
            'Children living in Australia, the UK, Europe, or the Middle East can coordinate consultations, schedules, and progress updates directly over WhatsApp.',
          descSi:
            'විදේශගතව සිටින දරුවන්ට තම දෙමාපියන් සඳහා ප්‍රතිකාර වෙන්කරවා ගැනීම සහ තොරතුරු ලබාගැනීම WhatsApp මඟින් පහසුවෙන් කළ හැක.',
        },
      ],
      processTitleEn: 'Core Panchakarma Therapies Included',
      processTitleSi: 'ප්‍රධාන පංචකර්ම ප්‍රතිකාර ක්‍රම',
      steps: [
        {
          titleEn: 'Taila Abhyanga & Sweda Steam',
          titleSi: 'තෛල අභ්‍යංග සහ ස්වේද කර්ම',
          descEn:
            'Warm medicated herbal oils tailored to your constitution followed by herbal steam baths to loosen deep stiffness and improve circulation.',
          descSi:
            'ශරීර ස්වභාවයට ගැලපෙන ඖෂධීය තෛල සම්බාහනය සහ ඖෂධීය වාෂ්ප ස්නානය මඟින් වේදනා සහ තෙහෙට්ටුව සමනය කරයි.',
        },
        {
          titleEn: 'Shirodhara & Nasya Karma',
          titleSi: 'ශිරෝධාරා සහ නශ්‍ය කර්ම',
          descEn:
            'Continuous warm herbal oil stream over the forehead and classical nasal therapies for sleep, stress relief, sinus clarity, and migraines.',
          descSi:
            'නින්ද නොයාම, මානසික ආතතිය, පීනස සහ හිසරදය සමනය සඳහා ශිරෝධාරා සහ නශ්‍ය කර්ම ප්‍රතිකාර.',
        },
        {
          titleEn: 'Kati Basti & Joint Poultices',
          titleSi: 'කටි වස්ති සහ පත්තු ප්‍රතිකාර',
          descEn:
            'Targeted warm medicated oil pooling over the lower back, neck, or knees paired with traditional Paththu and Thavili therapy.',
          descSi:
            'කොඳු ඇට පෙළ, ගෙල සහ දණහිස් වේදනා සඳහා විශේෂ කටි වස්ති, තැවිලි සහ ඖෂධීය පත්තු ප්‍රතිකාර.',
        },
        {
          titleEn: 'Personalized Kashaya & Pathya Diet',
          titleSi: 'පෞද්ගලික ඖෂධ සහ පත්‍ය ආහාර',
          descEn:
            'Freshly prepared internal herbal decoctions and light digestible meals matched to each phase of recovery.',
          descSi:
            'රෝගී තත්ත්වයට අනුකූලව නැවුම් කෂාය වර්ග සහ ශරීරයට හිතකර පත්‍ය ආහාර වේල් සැලසුම් කරයි.',
        },
      ],
      showPackages: true,
      branchIndex: 0,
      locationImage: '/assets/branch-matara-facade.jpg',
      faqs: [
        {
          qEn: 'How long should a Panchakarma program be?',
          qSi: 'පංචකර්ම වැඩසටහනක් කොපමණ දින ගණනක් පවතීද?',
          aEn: 'We offer structured 3-day, 7-day, 14-day, and 21-day programs. A 3 to 7-day course suits stress relief and rejuvenation, while 14 to 21 days is recommended for chronic spine, joint, or neurological recovery.',
          aSi: 'දින 3, 7, 14 සහ 21 ලෙස වැඩසටහන් පවතී. මානසික සුවතාව සඳහා දින 3-7 ක්ද, දිගුකාලීන කොඳු ඇට පෙළ හෝ සන්ධි ප්‍රතිකාර සඳහා දින 14-21 ක්ද නිර්දේශ කෙරේ.',
        },
        {
          qEn: 'Can I book a residential room for my parents from abroad?',
          qSi: 'විදේශයේ සිට දෙමාපියන් සඳහා නේවාසික කාමරයක් වෙන්කරවා ගත හැකිද?',
          aEn: 'Yes. Message us on WhatsApp with recent medical reports or X-rays. Our doctors will review suitability, suggest the right package duration, and confirm room availability in Matara.',
          aSi: 'ඔව්. මෑත කාලීන වෛද්‍ය වාර්තා WhatsApp මඟින් එවා වෛද්‍ය උපදෙස් ලබාගෙන මාතර නේවාසික කාමර වෙන්කරවා ගත හැක.',
        },
        {
          qEn: 'Are meals included with residential inpatient stays?',
          qSi: 'නේවාසික ප්‍රතිකාර සඳහා ආහාර ඇතුළත්ද?',
          aEn: 'Yes. Residential stays include tailored Pathya Ayurvedic meals prepared to support your specific treatment plan.',
          aSi: 'ඔව්. ප්‍රතිකාර ක්‍රමයට ගැලපෙන පත්‍ය ආයුර්වේද ආහාර වේල් නේවාසික රෝගීන් සඳහා සපයනු ලැබේ.',
        },
      ],
    },
    'orthopedic-ayurveda': {
      slug: 'orthopedic-ayurveda',
      metaTitle: 'Ayurvedic Orthopedic, Kadum Bidum & Sciatica Care in Matara | Sithsuwa Hospital',
      metaDescription:
        'Traditional Gampaha Siddhayurveda orthopedic bone-setting (Kadum Bidum), fracture rehabilitation, sciatica, lumbar disc pain, cervical spondylosis, and arthritis treatment in Matara and Katuwana.',
      keywords: [
        'Kadum Bidum Matara',
        'Ayurveda bone setting Matara',
        'sciatica Ayurveda Sri Lanka',
        'Ayurvedic fracture treatment Southern Province',
        'back pain arthritis Ayurveda Matara',
        'Sithsuwa orthopedic Ayurveda',
      ],
      eyebrowEn: 'Traditional Bone Setting · Spine & Joint Rehabilitation',
      eyebrowSi: 'සාම්ප්‍රදායික කැඩුම් බිඳුම් · කොඳු ඇට පෙළ සහ සන්ධි ප්‍රතිකාර',
      titleEn: 'Orthopedic Ayurveda, Kadum Bidum & Sciatica Care',
      titleSi: 'කැඩුම් බිඳුම්, කොඳු ඇට පෙළ සහ සන්ධි ආයුර්වේද ප්‍රතිකාර',
      leadEn:
        'Multi-generational Gampaha Siddhayurveda expertise in fractures, ligament injuries, lumbar sciatica, disc bulges, cervical spondylosis, osteoarthritis, and post-surgical mobility recovery.',
      leadSi:
        'පරම්පරා ගණනාවක ගම්පහ සිද්ධායුර්වේද දැනුමින් අස්ථි බිඳීම්, කැඩුම් බිඳුම්, සයටිකා, කොඳු ඇට පෙළේ වේදනා, ආතරයිටිස් සහ සන්ධි රෝග සඳහා විශ්වාසනීය ප්‍රතිකාර.',
      heroImage: '/assets/treatment-bone-setting.jpg',
      heroAltEn: 'Traditional Ayurvedic orthopedic care, herbal pastes, and bone setting at Sithsuwa Hospital',
      whatsappPrefillEn:
        'Hello Sithsuwa Hospital, I would like to consult about orthopedic, Kadum Bidum, sciatica, or joint treatment.',
      whatsappPrefillSi:
        'ආයුබෝවන් සිත්සුව රෝහල, කැඩුම් බිඳුම්, කොඳු ඇට පෙළ හෝ සන්ධි ප්‍රතිකාර පිළිබඳ විමසීමට අවශ්‍යයි.',
      highlights: [
        {
          titleEn: 'Fractures & Sports Injuries (Kadum Bidum)',
          titleSi: 'අස්ථි බිඳීම් සහ කැඩුම් බිඳුම්',
          descEn:
            'Careful assessment using your X-rays combined with traditional herbal Paththu pastes, protective splinting, and guided mobility recovery.',
          descSi:
            'X-ray වාර්තා පරීක්ෂා කර සාම්ප්‍රදායික ඖෂධීය පත්තු, තැවිලි සහ සුරක්ෂිත බැඳුම් ක්‍රම මඟින් ක්‍රමානුකූලව සුවපත් කිරීම.',
        },
        {
          titleEn: 'Sciatica, Lumbar & Cervical Spine',
          titleSi: 'සයටිකා, කොඳු ඇට පෙළ සහ ගෙල වේදනා',
          descEn:
            'Structured courses combining Kati Basti, Greeva Basti, warm medicated oil therapy, and internal Vata-balancing decoctions.',
          descSi:
            'කටි වස්ති, ග්‍රීවා වස්ති, ඖෂධීය තෛල ප්‍රතිකාර සහ වාත සමන කෂාය මඟින් දිගුකාලීන කොන්දේ සහ ගෙල වේදනා සමනය.',
        },
        {
          titleEn: 'Arthritis, Knee & Stroke Rehabilitation',
          titleSi: 'සන්ධි වාත, දණහිස් සහ අංශභාග පුනරුත්ථාපනය',
          descEn:
            'Multi-week outpatient or inpatient ward programs to reduce joint swelling, restore walking confidence, and rebuild nerve strength.',
          descSi:
            'සන්ධි ඉදිමුම අඩු කිරීමට, ඇවිදීමේ හැකියාව වැඩිදියුණු කිරීමට සහ ස්නායු ශක්තිමත් කිරීමට නේවාසික සහ බාහිර ප්‍රතිකාර.',
        },
      ],
      processTitleEn: 'How Your Orthopedic & Spine Care Works',
      processTitleSi: 'ප්‍රතිකාර ක්‍රියාවලිය සිදුවන ආකාරය',
      steps: [
        {
          titleEn: '1. Clinical Review & Scan Check',
          titleSi: '1. වෛද්‍ය පරීක්ෂාව සහ වාර්තා විමසුම',
          descEn:
            'Bring existing X-rays, MRI/CT scans, or discharge summaries. Our physicians examine alignment, swelling, nerve signs, and safety first.',
          descSi:
            'ඔබ සතු X-ray, MRI හෝ වෛද්‍ය වාර්තා රැගෙන එන්න. වෛද්‍යවරුන් සියල්ල පරීක්ෂා කර ආරක්ෂිතම ප්‍රතිකාර සැලැස්ම තීරණය කරයි.',
        },
        {
          titleEn: '2. Paththu, Thavili & Medicated Oils',
          titleSi: '2. ඖෂධීය පත්තු, තැවිලි සහ තෛල',
          descEn:
            'Freshly ground herbal pastes, warm poultices, and classical orthopedic oils calm inflammation and promote tissue healing.',
          descSi:
            'නැවුම් ඖෂධීය පත්තු, උණුසුම් තැවිලි සහ සාම්ප්‍රදායික තෛල වර්ග මඟින් ඉදිමුම සහ වේදනාව අඩු කරයි.',
        },
        {
          titleEn: '3. Targeted Spine & Joint Courses',
          titleSi: '3. ක්‍රමානුකූල ප්‍රතිකාර මාලාව',
          descEn:
            'Depending on severity, follow scheduled outpatient dressings or stay in our Matara inpatient unit for twice-daily supervised care.',
          descSi:
            'රෝගී තත්ත්වය අනුව බාහිරව පැමිණ හෝ මාතර නේවාසික ඒකකයේ නැවතී දිනකට දෙවරක් ප්‍රතිකාර ලබාගත හැක.',
        },
        {
          titleEn: '4. Guided Recovery & Medical Reports',
          titleSi: '4. සුවපත් වීමේ උපදෙස් සහ වෛද්‍ය වාර්තා',
          descEn:
            'Receive clear home-care guidance, herbal follow-up medicines, and official hospital medical reports or bills when needed for workplace or insurance records.',
          descSi:
            'නිවසේදී අනුගමනය කළ යුතු උපදෙස්, ඖෂධ සහ අවශ්‍ය විටෙක නිල වෛද්‍ය වාර්තා ලබාගත හැක.',
        },
      ],
      branchIndex: 0,
      faqs: [
        {
          qEn: 'Should I bring my X-ray or MRI scan before starting treatment?',
          qSi: 'ප්‍රතිකාර ආරම්භ කිරීමට පෙර X-ray හෝ MRI වාර්තා රැගෙන ආ යුතුද?',
          aEn: 'Yes. Bringing your latest X-ray, MRI, or hospital report helps our physicians evaluate bone alignment and disc condition accurately before recommending any hands-on therapy.',
          aSi: 'ඔව්. මෑත කාලීන X-ray හෝ MRI වාර්තා රැගෙන ඒම නිවැරදි සහ ආරක්ෂිත ප්‍රතිකාර සැලසුම් කිරීමට ඉතා වැදගත් වේ.',
        },
        {
          qEn: 'Can post-accident or stroke patients stay at Matara hospital?',
          qSi: 'අනතුරුවලින් පසු හෝ අංශභාග රෝගීන්ට මාතර රෝහලේ නේවාසිකව ප්‍රතිකාර ගත හැකිද?',
          aEn: 'Yes. Our Matara Main Hospital has residential patient rooms with Pathya meals and daily morning and evening supervised therapy sessions.',
          aSi: 'ඔව්. මාතර ප්‍රධාන රෝහලේ පත්‍ය ආහාර සහ උදේ සවස ප්‍රතිකාර සහිත නේවාසික කාමර පහසුකම් ඇත.',
        },
        {
          qEn: 'Are orthopedic consultations available in Katuwana as well?',
          qSi: 'කටුවන ශාඛාවේදීත් කැඩුම් බිඳුම් ප්‍රතිකාර ලබාගත හැකිද?',
          aEn: 'Yes. Outpatient orthopedic consultations, herbal pastes, and follow-up care are available at Katuwana on Monday, Wednesday, and Saturday (8:00 AM - 6:00 PM).',
          aSi: 'ඔව්. සඳුදා, බදාදා සහ සෙනසුරාදා දිනවල පෙ.ව. 8.00 - ප.ව. 6.00 දක්වා කටුවන ශාඛාවේදී බාහිර ප්‍රතිකාර ලබාගත හැක.',
        },
      ],
    },
    'katuwana-dispensary': {
      slug: 'katuwana-dispensary',
      metaTitle: 'Sithsuwa Ayurveda Dispensary Katuwana | Middeniya Road, Katuwana',
      metaDescription:
        'Visit Sithsuwa Gampaha Siddhayurveda Outpatient Dispensary on Middeniya Road, Katuwana. Open Monday, Wednesday & Saturday (8:00 AM - 6:00 PM) for Ayurvedic consultations, Kadum Bidum, and fresh herbal medicines.',
      keywords: [
        'Katuwana Ayurveda',
        'Sithsuwa Katuwana',
        'Gampaha Siddhayurveda Katuwana',
        'Ayurveda dispensary Walasmulla Middeniya',
        'Kadum Bidum Katuwana',
        'Ayurveda doctor Hambantota',
      ],
      eyebrowEn: 'Hambantota District · Middeniya Road, Katuwana',
      eyebrowSi: 'හම්බන්තොට දිස්ත්‍රික්කය · මිද්දෙණිය පාර, කටුවන',
      titleEn: 'Sithsuwa Outpatient Dispensary, Katuwana',
      titleSi: 'සිත්සුව ගම්පහ සිද්ධායුර්වේද බෙහෙත් ශාලාව, කටුවන',
      leadEn:
        'Our ancestral village outpatient dispensary serving Katuwana, Walasmulla, Middeniya, and surrounding communities with authentic Gampaha Siddhayurveda consultations and fresh herbal formulations.',
      leadSi:
        'කටුවන, වලස්මුල්ල, මිද්දෙණිය සහ අවට ප්‍රදේශවාසීන් වෙනුවෙන් පරම්පරා ගණනාවක් පුරා සේවය සපයන සාම්ප්‍රදායික ගම්පහ සිද්ධායුර්වේද බාහිර රෝගී ප්‍රතිකාර අංශය.',
      heroImage: '/assets/branch-katuwana.jpg',
      heroAltEn: 'Sithsuwa Gampaha Siddhayurveda Outpatient Dispensary on Middeniya Road, Katuwana',
      whatsappPrefillEn:
        'Hello Sithsuwa Hospital, I would like to confirm Katuwana dispensary clinic hours and consultations.',
      whatsappPrefillSi:
        'ආයුබෝවන් සිත්සුව රෝහල, කටුවන බෙහෙත් ශාලාවේ ප්‍රතිකාර වේලාවන් පිළිබඳ විමසීමට අවශ්‍යයි.',
      highlights: [
        {
          titleEn: 'Open Mon, Wed & Sat (8 AM - 6 PM)',
          titleSi: 'සඳුදා, බදාදා සහ සෙනසුරාදා (පෙ.ව. 8 - ප.ව. 6)',
          descEn:
            'Conveniently open on Katuwana Pola days (Wednesday and Saturday) plus Monday so families from nearby towns can visit easily. Closed on Poya days.',
          descSi:
            'කටුවන පොළ දින වන බදාදා සහ සෙනසුරාදා මෙන්ම සඳුදා දිනවලද විවෘතය. පුර පසළොස්වක පොහොය දිනවල වසා ඇත.',
        },
        {
          titleEn: 'OPD Consultations & Herbal Dispensary',
          titleSi: 'බාහිර රෝගී ප්‍රතිකාර සහ ඖෂධශාලාව',
          descEn:
            'Walk-in consultations with Dr. Ajith Upali Ranaweera for fractures, joint pain, sciatica, sinusitis, digestive care, and classical herbal medicines including Prathishakthi Peyawa.',
          descSi:
            'කැඩුම් බිඳුම්, සන්ධි වේදනා, සයටිකා, පීනස, ගැස්ට්‍රයිටිස් ඇතුළු සර්වාංග රෝග ප්‍රතිකාර සහ ප්‍රතිශක්ති පේයාව ඇතුළු ඖෂධ.',
        },
        {
          titleEn: 'Direct Link to Matara Inpatient Hospital',
          titleSi: 'මාතර ප්‍රධාන රෝහල සමඟ සෘජු සම්බන්ධතාව',
          descEn:
            'Patients requiring overnight inpatient rooms or full Panchakarma therapy are smoothly coordinated with our Matara Main Hospital.',
          descSi:
            'නේවාසික ප්‍රතිකාර හෝ සම්පූර්ණ පංචකර්ම වැඩසටහන් අවශ්‍ය රෝගීන් සඳහා මාතර ප්‍රධාන රෝහල සමඟ සෘජු සම්බන්ධීකරණය.',
        },
      ],
      processTitleEn: 'Visiting Katuwana Dispensary',
      processTitleSi: 'කටුවන බෙහෙත් ශාලාවට පැමිණීමට පෙර',
      steps: [
        {
          titleEn: 'Easy Roadside Location',
          titleSi: 'පහසු පිවිසුම',
          descEn:
            'Located directly on Walasmulla - Katuwana - Middeniya Road in Katuwana town with straightforward access by bus or vehicle.',
          descSi:
            'වලස්මුල්ල - කටුවන - මිද්දෙණිය ප්‍රධාන මාර්ගයට මුහුණලා කටුවන නගරයේ පිහිටා ඇත.',
        },
        {
          titleEn: 'Walk-In During Clinic Days',
          titleSi: 'විවෘත දිනවල සෘජුවම පැමිණෙන්න',
          descEn:
            'No complicated booking needed for routine outpatient consultations on Monday, Wednesday, or Saturday between 8:00 AM and 6:00 PM.',
          descSi:
            'සඳුදා, බදාදා හෝ සෙනසුරාදා පෙ.ව. 8.00 සිට ප.ව. 6.00 දක්වා බාහිර රෝගී ප්‍රතිකාර සඳහා පැමිණිය හැක.',
        },
        {
          titleEn: 'Call Before Long Trips',
          titleSi: 'දුර සිට පැමිණීමට පෙර අමතන්න',
          descEn:
            'Traveling from Walasmulla, Tangalle, Embilipitiya, or Middeniya? Call or WhatsApp +94 71 830 1571 to confirm before setting off.',
          descSi:
            'වලස්මුල්ල, තංගල්ල, ඇඹිලිපිටිය හෝ මිද්දෙණිය වැනි දුර ප්‍රදේශවලින් පැමිණේ නම් පෙර දුරකථනයෙන් විමසා පැමිණීම වඩාත් පහසුය.',
        },
        {
          titleEn: 'Freshly Dispensed Herbal Remedies',
          titleSi: 'නැවුම් ආයුර්වේද ඖෂධ',
          descEn:
            'Prescribed Kashaya, oils, Churna, balms, and Prathishakthi Peyawa are dispensed directly at the counter with clear Sinhala dosage guidance.',
          descSi:
            'වෛද්‍යවරයා නිර්දේශ කරන කෂාය, තෛල, චූර්ණ සහ ප්‍රතිශක්ති පේයාව පැහැදිලි භාවිත උපදෙස් සමඟ එවෙලේම ලබාගත හැක.',
        },
      ],
      branchIndex: 1,
      locationImage: '/assets/branch-katuwana-interior.jpg',
      faqs: [
        {
          qEn: 'Which days is Sithsuwa Katuwana open?',
          qSi: 'කටුවන බෙහෙත් ශාලාව විවෘත දින මොනවාද?',
          aEn: 'Katuwana Outpatient Dispensary is open on Monday, Wednesday, and Saturday from 8:00 AM to 6:00 PM. It is closed on Tuesday, Thursday, Friday, Sunday, and Full Moon Poya Days.',
          aSi: 'සඳුදා, බදාදා සහ සෙනසුරාදා පෙ.ව. 8.00 සිට ප.ව. 6.00 දක්වා විවෘතය. අඟහරුවාදා, බ්‍රහස්පතින්දා, සිකුරාදා, ඉරිදා සහ පොහොය දිනවල වසා ඇත.',
        },
        {
          qEn: 'What if I need care on Tuesday, Thursday, Friday, or Sunday?',
          qSi: 'අඟහරුවාදා, බ්‍රහස්පතින්දා, සිකුරාදා හෝ ඉරිදා ප්‍රතිකාර අවශ්‍ය නම් කුමක් කළ යුතුද?',
          aEn: 'Our Matara Main Hospital (No. 45, Elawella Road, Matara) is open Monday to Friday and Sunday from 8:00 AM to 8:00 PM, and Saturday 6:00 PM to 8:00 PM.',
          aSi: 'මාතර ප්‍රධාන රෝහල (නො. 45, ඇළවේල්ල පාර) සඳුදා සිට සිකුරාදා සහ ඉරිදා පෙ.ව. 8.00 - ප.ව. 8.00 දක්වාත්, සෙනසුරාදා ප.ව. 6.00 - 8.00 දක්වාත් විවෘතය.',
        },
        {
          qEn: 'Can I buy Prathishakthi Peyawa at the Katuwana branch?',
          qSi: 'කටුවන ශාඛාවෙන් ප්‍රතිශක්ති පේයාව ලබාගත හැකිද?',
          aEn: 'Yes. Prathishakthi Peyawa and classical Sithsuwa herbal formulations are available at the Katuwana dispensary during open hours.',
          aSi: 'ඔව්. කටුවන ඖෂධශාලාව විවෘත වේලාවන්හිදී ප්‍රතිශක්ති පේයාව ඇතුළු ඖෂධ ලබාගත හැක.',
        },
      ],
    },
  } as Record<'panchakarma-matara' | 'orthopedic-ayurveda' | 'katuwana-dispensary', ServiceLandingPage>,
};

export function getWhatsAppHref(lang: 'en' | 'si'): string {
  const msg = lang === 'si' ? HOSPITAL_SITE.whatsappMessageSi : HOSPITAL_SITE.whatsappMessageEn;
  return `https://wa.me/${HOSPITAL_SITE.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

export function getCustomWhatsAppHref(message: string): string {
  return `https://wa.me/${HOSPITAL_SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getMailtoHref(subject: string, body: string): string {
  return `mailto:${HOSPITAL_SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
