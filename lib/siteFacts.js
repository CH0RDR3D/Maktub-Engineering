/**
 * Single source of truth for Maktub Engineering & General Supply Limited facts,
 * registrations, branches, contact channels, and stats.
 *
 * Confirmed against Phase 0 audit (2026-12-15):
 * - Branches: 2 (Lusaka HQ + Muchinga Provincial Branch); Copperbelt is part of the supply network.
 * - Years in business: computed dynamically from incorporation date (2020-01-10).
 * - Accreditations: 8+ statutory/regulatory entries.
 * - Primary email: info@maktubengineering.com; primary phone & WhatsApp: +260978294747.
 */

export const INCORPORATION_DATE = '2020-01-10';

/**
 * Computes completed full years since incorporation, floored to an integer.
 * @param {Date} [referenceDate]
 * @returns {number}
 */
export function getYearsInBusiness(referenceDate = new Date()) {
  const start = new Date(INCORPORATION_DATE);
  let years = referenceDate.getUTCFullYear() - start.getUTCFullYear();
  const monthDiff = referenceDate.getUTCMonth() - start.getUTCMonth();
  const dayDiff = referenceDate.getUTCDate() - start.getUTCDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    years -= 1;
  }
  return Math.max(years, 1);
}

export const SITE_FACTS = {
  companyName: 'Maktub Engineering & General Supply Limited',
  shortName: 'Maktub Engineering',
  tagline: 'Empowering Your Vision By Helping You To Build Stronger Structures.',
  incorporationDate: INCORPORATION_DATE,
  incorporationLabel: '10 January 2020',
  incorporationShort: 'January 2020',
  country: 'Zambia',
  url: 'https://maktubengineering.com',
  logo: {
    png: '/images/maktub-logo.png',
    webp: '/images/maktub-logo.webp',
    ico: '/images/maktub-logo.ico',
    alt: 'Maktub Engineering Logo'
  },

  contact: {
    email: 'info@maktubengineering.com',
    primaryPhone: '+260978294747',
    primaryPhoneDisplay: '+260-978-294-747',
    primaryPhoneFormatted: '+260 978 294 747',
    secondaryPhone: '+260966363525',
    secondaryPhoneDisplay: '+260-966-363-525',
    whatsappNumber: '260978294747',
    whatsappUrl: 'https://wa.me/260978294747',
    officeHours: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00'
    }
  },

  registrations: {
    pacra: {
      code: '120200000224',
      label: 'PACRA Reg No. 120200000224'
    },
    zra: {
      tpin: '2558884909',
      label: 'TPIN: 2558884909'
    },
    eiz: {
      number: 'SC22022038667',
      class: 'C2',
      label: 'EIZ Class C2'
    },
    ncc: {
      grades: ['Grade 5 Category C', 'Grade 6 Category E', 'Grade 4 Category R'],
      label: 'NCC Grade 5'
    },
    zppa: {
      ceec: 'CEEC Category 2 (100% Citizen Owned)',
      label: 'ZPPA Approved'
    },
    mod: {
      vin: 'MOD/VIN/1238/23',
      label: 'Ministry of Defence Cleared Vendor'
    },
    workersComp: {
      accountNo: '0004507431091'
    },
    napsa: {
      accountNo: '5603132',
      certificateNo: 'CFC88496A17608718767461299'
    }
  },

  branches: [
    {
      id: 'lusaka-hq',
      name: 'Main Branch — Lusaka HQ',
      shortTitle: 'Lusaka Head Office',
      province: 'Lusaka Province',
      street: 'Woodgate House ZSIC, Floor 6, Room 1, Next to Stanbic, Cairo Road',
      shortAddress: 'Woodgate House ZSIC, Floor 6, Room 1, Cairo Road, Lusaka',
      city: 'Lusaka',
      country: 'ZM',
      mapsUrl: 'https://maps.google.com/?q=Woodgate+House+Cairo+Road+Lusaka+Zambia',
      geo: { latitude: -15.4216, longitude: 28.2831 }
    },
    {
      id: 'muchinga',
      name: 'Muchinga Province Branch',
      shortTitle: 'Muchinga Provincial Branch',
      province: 'Muchinga Province',
      street: 'Chalabesa Kanchibiya Area, Muchinga District',
      shortAddress: 'Chalabesa Kanchibiya Area, Muchinga Province',
      city: 'Chalabesa',
      country: 'ZM'
    }
  ],

  supplyNetworkNote: 'Lusaka, the Copperbelt, and Muchinga Province',
  coverageProvincesCount: 10,
  serviceDivisionsCount: 3,
  accreditationsCount: 8,
  branchCount: 2,

  hero: {
    headline: 'BUILD STRONGER. SUPPLY SMARTER.',
    subheadline: 'Empowering Your Vision By Helping You To Build Stronger Structures.',
    trustChips: [
      'NCC Grade 5',
      'EIZ Class C2',
      'Nationwide Delivery'
    ]
  },

  downloads: [
    {
      id: 'company-profile',
      title: 'Maktub Engineering Company Profile',
      category: 'Capability Statement',
      fileType: 'PDF',
      sizeLabel: '2.18 MB',
      href: '/resources/pdf/MAKTUBPROFILE.pdf',
      featured: true
    },
    {
      id: 'zppa-cert',
      title: 'ZPPA Supplier Registration Certificate',
      category: 'Public Procurement',
      fileType: 'PDF',
      sizeLabel: '2.58 MB',
      href: '/resources/pdf/zppa-cert.pdf',
      featured: true
    },
    {
      id: 'zra-tcc',
      title: 'ZRA Tax Clearance Certificate',
      category: 'Tax Compliance',
      fileType: 'PDF',
      sizeLabel: '1.58 MB',
      href: '/resources/pdf/zracert.pdf',
      featured: true
    },
    {
      id: 'eiz-license',
      title: 'EIZ Practicing License 2026',
      category: 'Engineering License',
      fileType: 'PDF',
      sizeLabel: '851 KB',
      href: '/resources/pdf/EIZ2026.pdf',
      featured: true
    },
    {
      id: 'ncc-grade5',
      title: 'NCC Grade 5 Certificate',
      category: 'Construction',
      fileType: 'PDF',
      sizeLabel: '315 KB',
      href: '/resources/pdf/ncc-cert.pdf',
      featured: false
    },
    {
      id: 'ncc-cat6-catr',
      title: 'NCC Grade 6 Cat E & Grade 4 Cat R',
      category: 'Electrical & Roads',
      fileType: 'PDF',
      sizeLabel: '822 KB',
      href: '/resources/pdf/ncc-cat6-catr-cert.pdf',
      featured: false
    },
    {
      id: 'ncc-cat3',
      title: 'NCC Category 3 Certificate',
      category: 'Construction',
      fileType: 'PDF',
      sizeLabel: '315 KB',
      href: '/resources/pdf/ncc-cat3-cert.pdf',
      featured: false
    },
    {
      id: 'mod-clearance',
      title: 'Ministry of Defence Vendor Clearance',
      category: 'Security Clearance',
      fileType: 'PDF',
      sizeLabel: '396 KB',
      href: '/resources/pdf/MinOfDef-cert.pdf',
      featured: false
    },
    {
      id: 'workers-comp',
      title: 'Workers’ Compensation Certificate 2026',
      category: 'Statutory Safety',
      fileType: 'PDF',
      sizeLabel: '566 KB',
      href: '/resources/pdf/WorkersCompensation2026.pdf',
      featured: false
    }
  ]
};

/**
 * Builds the homepage / overview KPI items dynamically from SITE_FACTS.
 * @returns {Array<{target: number, suffix: string, label: string, icon: string}>}
 */
export function getSiteStats() {
  return [
    {
      target: getYearsInBusiness(),
      suffix: '+',
      label: 'Years in Business',
      icon: 'ti ti-calendar'
    },
    {
      target: SITE_FACTS.serviceDivisionsCount,
      suffix: '',
      label: 'Service Divisions',
      icon: 'ti ti-tool'
    },
    {
      target: SITE_FACTS.accreditationsCount,
      suffix: '+',
      label: 'Accreditations & Licenses',
      icon: 'ti ti-certificate'
    },
    {
      target: SITE_FACTS.branchCount,
      suffix: '',
      label: 'Provincial Branches',
      icon: 'ti ti-map-pin'
    }
  ];
}
