/**
 * Modular Public Hospital Website Configuration.
 * Swap this single config file + logos to launch a white-label bilingual website
 * for any Ayurvedic hospital or dispensary client.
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
  seoDescriptionEn:
    'Trusted Gampaha Siddhayurveda Hospital in Matara and Katuwana offering orthopedic bone-setting, Panchakarma therapy, inpatient residential care, and classical herbal formulations.',
  seoKeywords: [
    'Sithsuwa',
    'Sithsuwa Hospital',
    'Ayurveda hospital Matara',
    'Gampaha Siddhayurveda Matara',
    'Panchakarma Matara',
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
      addressEn: 'No. 45, Elawella Road, Matara 81000, Sri Lanka',
      streetAddress: 'No. 45, Elawella Road',
      addressLocality: 'Matara',
      addressRegion: 'Southern Province',
      postalCode: '81000',
      addressSi: 'නො. 45, ඇළවේල්ල පාර, මාතර',
      hoursEn: 'Mon – Fri & Sun: 8:00 AM – 8:00 PM · Sat: 6:00 PM – 8:00 PM',
      hoursSi: 'සඳුදා – සිකුරාදා සහ ඉරිදා: පෙ.ව. 8.00 – ප.ව. 8.00 · සෙනසුරාදා: ප.ව. 6.00 – 8.00',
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
      addressEn: 'Middeniya Road, Katuwana, Sri Lanka',
      streetAddress: 'Middeniya Road',
      addressLocality: 'Katuwana',
      addressRegion: 'Southern Province',
      postalCode: '82500',
      addressSi: 'මිද්දෙණිය පාර, කටුවන',
      hoursEn: 'Monday, Wednesday & Saturday: 8:00 AM – 6:00 PM',
      hoursSi: 'සඳුදා, බදාදා සහ සෙනසුරාදා: පෙ.ව. 8.00 – ප.ව. 6.00',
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
      roleEn: 'Consultant Physician & Traditional Practitioner',
      roleSi: 'පාරම්පරික හා උපාධිධාරී විශේෂඥ ආයුර්වේද වෛද්‍ය',
      qualification: 'D.S.A.M.S. (University of Kelaniya)',
      focusEn: 'Orthopedic fractures, bone-setting, spinal & sciatica rehabilitation, inpatient Panchakarma care.',
      focusSi: 'කැඩුම් බිඳුම්, අස්ථි හා කොඳු ඇට පෙළ ආශ්‍රිත රෝග, ස්නායු හා පංචකර්ම නේවාසික ප්‍රතිකාර.',
    },
    {
      nameEn: 'Dr. D. P. L. N. Nimalsooriya',
      nameSi: 'වෛද්‍ය ඩී. පී. ලක්ෂ්මි එන්. නිමල්සූරිය',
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
      descEn: 'Traditional immobilization, Paththu herbal pastes, Thavili & post-surgical knee/lumbar rehabilitation.',
      descSi: 'සාම්ප්‍රදායික පත්තු, තැවිලි සහ අස්ථි සැකසීමේ විශේෂ ප්‍රතිකාර.',
    },
    {
      en: 'Complete Panchakarma Suite',
      si: 'සියලුම පංචකර්ම ප්‍රතිකාර',
      descEn: 'Kati Wasthi, Shirodhara, Sweda herbal steam baths, Nasya Karma & Taila Abhyanga therapy.',
      descSi: 'කටි වස්ති, ශිරෝධාරා, ස්වේද කර්ම (වාෂ්ප ස්නානය), නශ්‍ය කර්ම සහ තෛල අභ්‍යංග.',
    },
    {
      en: 'Residential Inpatient Unit (Matara)',
      si: 'නේවාසික ප්‍රතිකාර ඒකකය (මාතර)',
      descEn: 'Peaceful residential patient rooms with Pathya herbal meals and supervised morning & evening therapies.',
      descSi: 'පත්‍ය ආහාර සහිත සුවපහසු නේවාසික කාමර හා උදේ සවස විශේෂ ප්‍රතිකාර.',
    },
    {
      en: 'Sciatica, Joint Vata & Neurological Care',
      si: 'සන්ධිගත වාත, ස්නායු හා අංශභාග රෝග',
      descEn: 'Structured multi-week courses for lumbar sciatica, cervical spondylosis, arthritis & hemiplegia.',
      descSi: 'කොඳු ඇට පෙළේ වේදනා, සන්ධි වාත, රක්තවාත සහ අංශභාග පුනරුත්ථාපන ප්‍රතිකාර.',
    },
    {
      en: 'Sinusitis, Asthma, Skin & Digestive Care',
      si: 'පීනස, හතිය, කුෂ්ඨ, අර්ශස් සහ ගැස්ට්‍රයිටිස්',
      descEn: 'Authentic classical Kashaya, Churna, Arishta & Guggulu formulations dispensed fresh.',
      descSi: 'පීනස, හතිය, චර්ම රෝග, අර්ශස්, අම්ලපිත්ත සහ කොලෙස්ටරෝල් සඳහා ඖෂධීය ප්‍රතිකාර.',
    },
    {
      en: 'Fertility & Pediatric Siddhayurveda',
      si: 'දරුඵල ප්‍රමාදය සහ ළමා රෝග',
      descEn: 'Gentle, time-tested Gampaha Siddhayurveda care for delayed conception and childhood wellness.',
      descSi: 'දරුඵල ප්‍රමාදය සහ ළමා රෝග සඳහා විශේෂඥ ආයුර්වේද වෛද්‍ය උපදේශන.',
    },
  ],
  featuredProduct: {
    nameEn: 'Prathishakthi Peyawa',
    nameSi: 'ප්‍රතිශක්ති පේයාව',
    priceLkr: 'Rs. 70 /-',
    descEn:
      'Sithsuwa’s signature packaged herbal immunity brew formulated for common cold, fever, headache, cough, throat discomfort, and sinusitis (Peenasa).',
    descSi:
      'සෙම්ප්‍රතිශ්‍යාව, උණ, හිසරදය, කැස්ස, උගුරේ අපහසුතා සහ පීනස සඳහා සිත්සුව විශේෂ ඖෂධීය පානය.',
    ingredientsEn: 'Coriander · Ginger · Thippili · Heen Araththa · Pathpadagam · Vishnukranthiya · Veniwelgeta',
  },
  faqs: [
    {
      qEn: 'Do I need an appointment before visiting?',
      qSi: 'පැමිණීමට පෙර වේලාවක් වෙන් කරගත යුතුද?',
      aEn: 'Outpatient consultations are generally walk-in during clinic hours. Please call or WhatsApp ahead before traveling from far away or for residential inpatient admissions.',
      aSi: 'බාහිර රෝගී ප්‍රතිකාර සඳහා සායනික වේලාවන් තුළ පැමිණිය හැක. දුර සිට පැමිණේ නම් හෝ නේවාසික ප්‍රතිකාර සඳහා පෙර දැනුම් දීම වඩාත් සුදුසුය.',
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
