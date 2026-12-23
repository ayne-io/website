export interface TwinStep {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const TWIN_STEPS: TwinStep[] = [
  {
    id: 'senses',
    index: '01 / 03',
    title: 'It senses',
    shortTitle: '01 It senses',
    description: 'Devices and trackers report what is happening, as it happens.',
  },
  {
    id: 'remembers',
    index: '02 / 03',
    title: 'It remembers',
    shortTitle: '02 It remembers',
    description: 'Every reading is kept, so you can see exactly what happened and when.',
  },
  {
    id: 'explains',
    index: '03 / 03',
    title: 'It explains',
    shortTitle: '03 It explains',
    description: 'It spots what is going wrong and tells you in plain words.',
  },
];

export interface PlatformLayer {
  id: 'L4' | 'L3' | 'L2' | 'L1';
  label: string;
  focusLabel: string;
  description: string;
}

export const PLATFORM_LAYERS: PlatformLayer[] = [
  {
    id: 'L4',
    label: 'L4 Explained',
    focusLabel: 'Focus: L4 Explained',
    description: 'Plain-language next steps, each linked to its evidence.',
  },
  {
    id: 'L3',
    label: 'L3 Predicted',
    focusLabel: 'Focus: L3 Predicted',
    description: 'Faults and risks spotted before they turn into costs.',
  },
  {
    id: 'L2',
    label: 'L2 Calculated',
    focusLabel: 'Focus: L2 Calculated',
    description: 'Trips, zones, thresholds. Simple rules you can check.',
  },
  {
    id: 'L1',
    label: 'L1 Raw data',
    focusLabel: 'Focus: L1 Raw data',
    description: 'Readings, location and photos, from hardware you already have.',
  },
];

export interface UseCaseSlide {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const USE_CASE_SLIDES: UseCaseSlide[] = [
  {
    id: 'uc-01',
    index: '01 / 11',
    title: 'Simulation ("What-If")',
    description: 'Test changes on your twin before risking real money, downtime, or equipment.',
  },
  {
    id: 'uc-02',
    index: '02 / 11',
    title: 'Prediction',
    description: 'Catch creeping warning signs early before they turn into emergency repairs.',
  },
  {
    id: 'uc-03',
    index: '03 / 11',
    title: 'Monitoring & Alerting',
    description: 'Continuous live state tracking and threshold alerts across your operation.',
  },
  {
    id: 'uc-04',
    index: '04 / 11',
    title: 'Security & Danger',
    description: 'Spot misuse, tampering, and hazards fast.',
  },
  {
    id: 'uc-05',
    index: '05 / 11',
    title: 'Decision Making',
    description: 'Plain-language tips linked to raw evidence.',
  },
  {
    id: 'uc-06',
    index: '06 / 11',
    title: 'API & Apps',
    description: 'Permissioned 4-layer data for your own tools.',
  },
  {
    id: 'uc-07',
    index: '07 / 11',
    title: 'Proof & Evidence',
    description: 'Timestamped, tamper-evident operational records.',
  },
  {
    id: 'uc-08',
    index: '08 / 11',
    title: 'Cost-Leak Analysis',
    description: 'Find silent losses and trace their source.',
  },
  {
    id: 'uc-09',
    index: '09 / 11',
    title: 'History & Replay',
    description: 'Rewind any incident step by step.',
  },
  {
    id: 'uc-10',
    index: '10 / 11',
    title: 'Compliance & Reports',
    description: 'Audit-ready logs and automated exports.',
  },
  {
    id: 'uc-11',
    index: '11 / 11',
    title: 'Resource & Flow',
    description: 'Balance capacity and bottlenecks across systems.',
  },
];

export interface AyneLine {
  id: string;
  pillLabel: string;
  name: string;
  description: string;
  status: string;
  dotColor: string;
  image: string;
  isPrimary?: boolean;
}

export const AYNE_LINES: AyneLine[] = [
  {
    id: 'fleet',
    pillLabel: 'Fleet',
    name: 'Ayne Fleet',
    description: 'Rental, taxi, delivery, government and marine fleets.',
    status: 'First line',
    dotColor: '#F5B800',
    image: '/assets/line-00-fleet.png',
    isPrimary: true,
  },
  {
    id: 'fb',
    pillLabel: 'F&B',
    name: 'Ayne F&B',
    description: 'Kitchens, fridges, cold-chain and food safety.',
    status: 'Planned',
    dotColor: '#EA906C',
    image: '/assets/line-01-fb.png',
  },
  {
    id: 'retail',
    pillLabel: 'Retail',
    name: 'Ayne Retail',
    description: 'Footfall, shelves, stockouts and shrinkage.',
    status: 'Planned',
    dotColor: '#B19CE6',
    image: '/assets/line-02-retail.png',
  },
  {
    id: 'building',
    pillLabel: 'Building',
    name: 'Ayne Building',
    description: 'Offices, malls and schools: energy, air and occupancy.',
    status: 'Planned',
    dotColor: '#8A9CF0',
    image: '/assets/line-03-building.png',
  },
  {
    id: 'parking',
    pillLabel: 'Parking',
    name: 'Ayne Parking',
    description: 'Bay occupancy, entries, exits and dwell time.',
    status: 'Planned',
    dotColor: '#E590C2',
    image: '/assets/line-04-parking.png',
  },
  {
    id: 'logistics',
    pillLabel: 'Logistics',
    name: 'Ayne Logistics',
    description: 'Warehouses, ports and the fleets between them.',
    status: 'Later',
    dotColor: '#69727A',
    image: '/assets/line-05-logistics.png',
  },
  {
    id: 'manufacturing',
    pillLabel: 'Manufacturing',
    name: 'Ayne Manufacturing',
    description: 'Whole production lines, beyond the PLC.',
    status: 'Later',
    dotColor: '#69727A',
    image: '/assets/line-06-manufacturing.png',
  },
  {
    id: 'healthcare',
    pillLabel: 'Healthcare',
    name: 'Ayne Healthcare',
    description: 'Hospital and clinic operations. Not diagnosis.',
    status: 'Later',
    dotColor: '#75C9D8',
    image: '/assets/line-07-healthcare.png',
  },
  {
    id: 'agri',
    pillLabel: 'Agri',
    name: 'Ayne Agri',
    description: 'Greenhouses, soil, water and climate.',
    status: 'Later',
    dotColor: '#58C49B',
    image: '/assets/line-08-agri.png',
  },
  {
    id: 'livestock',
    pillLabel: 'Livestock',
    name: 'Ayne Livestock',
    description: 'Herds, flocks and fish: health and movement.',
    status: 'Later',
    dotColor: '#69727A',
    image: '/assets/line-09-livestock.png',
  },
  {
    id: 'infra',
    pillLabel: 'Infra',
    name: 'Ayne Infra',
    description: 'Power grids, roads, water networks and lighting.',
    status: 'Later',
    dotColor: '#69727A',
    image: '/assets/line-10-infra.png',
  },
  {
    id: 'home',
    pillLabel: 'Home',
    name: 'Ayne Home',
    description: 'Personal properties: energy, safety, air and appliances.',
    status: 'B2C Track',
    dotColor: '#69727A',
    image: '/assets/line-11-home.png',
  },
  {
    id: 'paperless',
    pillLabel: 'Paperless',
    name: 'Ayne Paperless',
    description: 'Batch paper-to-structured-data pipeline. Not a live twin.',
    status: 'Ayne Capture',
    dotColor: '#69727A',
    image: '/assets/line-12-paperless.png',
  },
  {
    id: 'wear',
    pillLabel: 'Wear',
    name: 'Ayne Wear',
    description: '3D wearable digital asset capture. Not a live twin.',
    status: 'Ayne Capture',
    dotColor: '#69727A',
    image: '/assets/line-13-wear.png',
  },
  {
    id: 'nature',
    pillLabel: 'Nature',
    name: 'Ayne Nature',
    description: 'Oceans, deserts and ecological systems.',
    status: 'Ayne Labs · R&D',
    dotColor: '#69727A',
    image: '/assets/line-14-nature.png',
  },
  {
    id: 'bio',
    pillLabel: 'Bio',
    name: 'Ayne Bio',
    description: 'Biological organs and biomedical twins.',
    status: 'Ayne Labs · R&D',
    dotColor: '#69727A',
    image: '/assets/line-15-bio.png',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Do I need new hardware?',
    a: 'Not always. Ayne works with trackers and sensors you already have, and installs devices when needed.',
  },
  {
    q: 'Where does the AI run?',
    a: "On Ayne's servers by default, or inside your own environment on request.",
  },
  {
    q: 'Does Ayne take actions for me?',
    a: 'No. Ayne senses, predicts and recommends. Your team or your own tools decide and act.',
  },
  {
    q: 'Can my other systems use the data?',
    a: 'Yes, through a permissioned API and webhooks, only with your approval.',
  },
  {
    q: 'Where are you starting?',
    a: 'With rental fleets in Muscat, then the UAE and Saudi Arabia.',
  },
  {
    q: 'What does it cost?',
    a: 'Pricing is shared in the first conversation.',
  },
];

export interface FleetCar {
  id: string;
  category: string;
  location: string;
  status: 'Healthy' | 'Service due' | 'Fault code';
  mileage: string;
  battery: string;
  faultCodes: string;
  nextService: string;
}

export const FLEET_CARS: FleetCar[] = [
  {
    id: 'MCT-042',
    category: 'Compact hatchback',
    location: 'Al Khuwair · 09:42 UTC',
    status: 'Healthy',
    mileage: '64,210 km',
    battery: '12.5 V',
    faultCodes: 'None',
    nextService: '15 Nov · 65,000 km',
  },
  {
    id: 'MCT-018',
    category: 'Saloon',
    location: 'Muscat Airport · 09:41 UTC',
    status: 'Service due',
    mileage: '49,880 km',
    battery: '12.4 V',
    faultCodes: 'None',
    nextService: 'Due in 120 km',
  },
  {
    id: 'MCT-063',
    category: 'SUV',
    location: 'Seeb · 09:42 UTC',
    status: 'Healthy',
    mileage: '31,450 km',
    battery: '12.7 V',
    faultCodes: 'None',
    nextService: '02 Dec · 35,000 km',
  },
  {
    id: 'MCT-031',
    category: 'Saloon',
    location: 'Ruwi · 09:38 UTC',
    status: 'Fault code',
    mileage: '78,105 km',
    battery: '11.8 V',
    faultCodes: 'P0302 · Misfire',
    nextService: '22 Nov · 80,000 km',
  },
  {
    id: 'MCT-027',
    category: 'Compact hatchback',
    location: 'Qurum · 09:41 UTC',
    status: 'Healthy',
    mileage: '22,940 km',
    battery: '12.6 V',
    faultCodes: 'None',
    nextService: '10 Dec · 25,000 km',
  },
  {
    id: 'MCT-055',
    category: 'SUV',
    location: 'Bawshar · 09:40 UTC',
    status: 'Healthy',
    mileage: '41,620 km',
    battery: '12.6 V',
    faultCodes: 'None',
    nextService: '28 Nov · 45,000 km',
  },
];
