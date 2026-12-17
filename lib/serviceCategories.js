/**
 * Typed/structured service categories sourced strictly from existing Maktub Engineering
 * site copy and capabilities.
 */

export const SERVICE_DIVISIONS = [
  { id: 'all', label: 'All' },
  { id: 'civil', label: 'Civil Engineering' },
  { id: 'equipment', label: 'Equipment' },
  { id: 'general', label: 'General Supplies' }
];

export const SERVICE_CATEGORIES = [
  {
    id: 'building-construction',
    division: 'civil',
    divisionLabel: 'Civil Engineering',
    title: 'Building Construction',
    shortDescription: 'Commercial, institutional, and residential structures built to NCC Grade 5 standards.',
    description:
      'Turnkey reinforced concrete and structural building works for government ministries, schools, NGOs, and commercial clients across Zambia.',
    tag: 'NCC Grade 5',
    image: '/resources/civileng.webp',
    alt: 'Commercial and institutional building construction by Maktub Engineering',
    bullets: [
      'Commercial & residential building works',
      'Institutional & government facility construction',
      'Structural concrete, masonry, and finishes',
      'Strict QA/QC and zero lost-time HSE compliance'
    ],
    credentials: ['NCC Grade 5 Category C', 'EIZ Class C2']
  },
  {
    id: 'road-bridge-works',
    division: 'civil',
    divisionLabel: 'Civil Engineering',
    title: 'Road & Bridge Works',
    shortDescription: 'Feeder roads, earthworks, drainage structures, and asphalt surfacing nationwide.',
    description:
      'Civil roadworks, grading, culvert installations, and earthworks executed under NCC Grade 4 Category R accreditation.',
    tag: 'Category R',
    image: '/resources/road.webp',
    alt: 'Road construction and earthworks operations',
    bullets: [
      'Feeder roads and gravel rehabilitation',
      'Asphalt surfacing and paving works',
      'Drainage channels, culverts, and earthworks',
      'Site clearance and civil infrastructure prep'
    ],
    credentials: ['NCC Grade 4 Category R', 'EIZ Class C2']
  },
  {
    id: 'equipment-supplies',
    division: 'equipment',
    divisionLabel: 'Heavy Machinery',
    title: 'Equipment Supplies',
    shortDescription: 'Procurement and delivery of heavy plant, earthmoving, and industrial machinery.',
    description:
      'Dependable sourcing and delivery of heavy construction and industrial machinery tailored to public and private sector tenders.',
    tag: 'CAT / Komatsu',
    image: '/resources/equipment2.webp',
    alt: 'Heavy plant machinery and equipment supply',
    bullets: [
      'Heavy machinery and plant procurement',
      'CAT, Komatsu, and Volvo equipment sourcing',
      'Commissioning and site handover support',
      'Compliant public-sector tender delivery'
    ],
    credentials: ['ZPPA Registered', 'CEEC Citizen Owned']
  },
  {
    id: 'machinery-repair',
    division: 'equipment',
    divisionLabel: 'Technical Support',
    title: 'Machinery Repair & Servicing',
    shortDescription: 'On-site diagnostics, scheduled maintenance, and full mechanical overhauls.',
    description:
      'Mobile technical teams providing rapid fault diagnostics, preventive servicing, and overhauls to minimize site downtime.',
    tag: 'Mobile Technicians',
    image: '/resources/repairs2.webp',
    alt: 'Mobile technicians servicing heavy industrial machinery',
    bullets: [
      'On-site diagnostics and troubleshooting',
      'Scheduled preventive fleet servicing',
      'Hydraulic and powertrain overhauls',
      'Rapid field dispatch across provinces'
    ],
    credentials: ['EIZ Registered Org', 'NCC Grade 6 Category E']
  },
  {
    id: 'ppe-safety',
    division: 'general',
    divisionLabel: 'General Supplies',
    title: 'PPE & Safety Equipment',
    shortDescription: 'Certified personal protective gear, industrial workwear, and site safety kits.',
    description:
      'Bulk supply of certified protective footwear, helmets, high-visibility workwear, and site safety equipment for industrial teams.',
    tag: 'EIZ & Labour Approved',
    image: '/resources/ppe.webp',
    alt: 'Certified personal protective equipment and safety gear',
    bullets: [
      'Hard hats, safety boots, and high-vis wear',
      'Respiratory, eye, and hearing protection',
      'Fire safety and first-aid site kits',
      'Bulk institutional and mine-spec orders'
    ],
    credentials: ['Workers’ Compensation Compliant', 'ZPPA Registered']
  },
  {
    id: 'office-school-furniture',
    division: 'general',
    divisionLabel: 'General Supplies',
    title: 'Office & School Furniture',
    shortDescription: 'Ergonomic office desks, classroom seating, and institutional fittings.',
    description:
      'Durable furniture and fittings for government departments, schools, universities, and corporate headquarters with nationwide delivery.',
    tag: 'Nationwide Delivery',
    image: '/resources/office.webp',
    alt: 'Institutional office and school furniture supply',
    bullets: [
      'Ergonomic executive and staff workstations',
      'Heavy-duty school desks and classroom chairs',
      'Conference room and reception fittings',
      'Delivery and assembly across all 10 provinces'
    ],
    credentials: ['ZPPA Registered', 'CEEC Category 2']
  },
  {
    id: 'construction-materials',
    division: 'general',
    divisionLabel: 'General Supplies',
    title: 'Construction Materials',
    shortDescription: 'Cement, reinforcing steel, roofing, aggregates, and bulk hardware.',
    description:
      'Reliable bulk procurement of certified structural materials and hardware to keep civil and building sites on schedule.',
    tag: 'Bulk Supply',
    image: '/resources/construction.webp',
    alt: 'Bulk construction materials, steel, and cement supply',
    bullets: [
      'Cement, reinforcement steel, and structural timber',
      'Roofing sheets, plumbing, and electrical fittings',
      'General industrial hardware and consumables',
      'Direct-to-site logistics from regional hubs'
    ],
    credentials: ['ZPPA Registered', 'Ministry of Defence Cleared']
  },
  {
    id: 'spare-parts',
    division: 'equipment',
    divisionLabel: 'Heavy Machinery',
    title: 'Spare Parts Supply',
    shortDescription: 'Genuine OEM filters, hydraulics, undercarriage, and wear components.',
    description:
      'Fast sourcing of genuine OEM spare parts and wear components for earthmoving, mining, and transport fleets.',
    tag: 'OEM Components',
    image: '/resources/warehouse.webp',
    alt: 'OEM spare parts and warehouse inventory',
    bullets: [
      'Komatsu, CAT, and Volvo OEM spares',
      'Filters, seals, belts, and hydraulic hoses',
      'Undercarriage and ground-engaging tools',
      'Scheduled replenishment for active sites'
    ],
    credentials: ['ZPPA Registered', 'PACRA Reg No. 120200000224']
  },
  {
    id: 'maintenance-renovation',
    division: 'civil',
    divisionLabel: 'Civil Engineering',
    title: 'Maintenance & Renovation',
    shortDescription: 'Structural refurbishment, roofing, painting, and facility upgrades.',
    description:
      'Comprehensive building rehabilitation, waterproofing, roofing replacement, and interior/exterior upgrades for institutions.',
    tag: 'EIZ Certified',
    image: '/resources/engineeringbuildings.webp',
    alt: 'Building maintenance and structural refurbishment',
    bullets: [
      'Structural refurbishment and concrete repair',
      'Roofing replacement and waterproofing',
      'Electrical and plumbing system upgrades',
      'Turnkey institutional facility maintenance'
    ],
    credentials: ['NCC Grade 5 Category C', 'NCC Grade 6 Category E']
  },
  {
    id: 'office-it-stationery',
    division: 'general',
    divisionLabel: 'General Supplies',
    title: 'Office Equipment, IT & Stationery',
    shortDescription: 'Printers, computing hardware, networking gear, and bulk stationery.',
    description:
      'End-to-end corporate procurement for IT hardware, multifunctional printers, and recurring office stationery consumables.',
    tag: 'ZPPA Registered',
    image: '/resources/office2.webp',
    alt: 'Corporate office IT equipment and stationery supply',
    bullets: [
      'Desktops, laptops, and enterprise printers',
      'Toners, paper, and daily stationery consumables',
      'Laboratory and institutional equipment fittings',
      'Framework agreements for public & NGO buyers'
    ],
    credentials: ['ZPPA Registered', 'CEEC Category 2']
  }
];

export const GREEN_ENERGY_LINK_TILE = {
  id: 'green-energy',
  title: 'Green Energy & Solar Solutions',
  description: '20 renewable power solutions and an 8-stage EPC delivery model for solar PV, BESS storage, and industrial microgrids.',
  tag: '20 Solutions · 8 EPC Stages',
  href: '/green-energy'
};
