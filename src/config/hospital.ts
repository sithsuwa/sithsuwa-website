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
