import { PlumbingService, CustomerReview, GalleryProject, FAQItem, StatItem } from '../types';

export const COMPANY_INFO = {
  name: "ProFlow Plumbing",
  tagline: "Reliable Plumbing Services, When You Need Them",
  phone: "+1 (000) 000-0000",
  phoneRaw: "10000000000",
  emergencyPhone: "+1 (000) 000-0000",
  email: "info@example.com",
  location: "Your City, USA",
  address: "100 Main Commercial Ave, Suite 400, Your City, USA",
  whatsappNumber: "+10000000000",
  licenseNumber: "MP-84920 / Master Plumber Certified",
  insuranceCoverage: "$2,000,000 General Liability & Full Bonding",
  hours: {
    emergency: "24/7 / 365 Days a Year",
    office: "Mon - Sat: 7:00 AM - 7:00 PM | Sun: 8:00 AM - 5:00 PM",
  },
  serviceRadiusMiles: 35,
  avgResponseTimeMin: "30-45 Minutes",
};

export const PLUMBING_SERVICES: PlumbingService[] = [
  {
    id: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    category: 'emergency',
    isEmergency: true,
    shortDesc: '24/7 immediate dispatch for burst pipes, severe overflows, and water shutoff crises with under 45-min arrival.',
    fullDesc: 'When plumbing disasters strike, every second counts to minimize water damage. Our fully stocked emergency response fleet is on 24/7 standby equipped with heavy-duty diagnostic gear, pipe-freezing kits, and rapid replacement components to halt leaks immediately.',
    iconName: 'Flame',
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$149 Diagnostic & Shutoff',
    estimatedTime: '30-45 Min Dispatch',
    commonIssues: ['Burst Frozen Pipes', 'Flooding Basement', 'Major Sewer Backups', 'Sudden Main Line Ruptures'],
    features: ['24/7 Live Dispatcher', 'No Overtime Extortion', 'Rapid Water Extraction Prep', '100% Guaranteed Repair']
  },
  {
    id: 'drain-cleaning',
    title: 'Drain Cleaning',
    category: 'drain-sewer',
    shortDesc: 'High-powered hydro jetting & motorized snaking to clear stubborn clogs, grease buildup, and roots.',
    fullDesc: 'Restore full drain velocity without corrosive chemicals that damage pipes. We utilize high-definition fiber-optic drain cameras to locate the blockage, followed by heavy-duty mechanical cabling or 4,000 PSI hydro-jetting to leave your pipes like new.',
    iconName: 'Waves',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$99 Drain Opening Special',
    estimatedTime: '1 - 2 Hours',
    commonIssues: ['Slow Draining Sinks', 'Gurgling Bathtubs', 'Foul Drain Odors', 'Frequent Backups'],
    features: ['Free In-Line Video Inspection', '4000 PSI Hydro-Jetting', 'Safe for All Pipe Types', '6-Month Clog-Free Guarantee']
  },
  {
    id: 'leak-repair',
    title: 'Leak Repair & Detection',
    category: 'repair',
    shortDesc: 'Non-invasive acoustic & thermal leak detection to pinpoint hidden slab and wall pipe breaches.',
    fullDesc: 'Hidden leaks behind drywall or under concrete foundations can silently hike your water bills and rot structural joists. We use state-of-the-art thermal imaging and acoustic sensors to detect the precise leak location before cutting into any drywall.',
    iconName: 'Droplet',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$129 Precision Inspection',
    estimatedTime: '1 - 3 Hours',
    commonIssues: ['Unexplained High Water Bill', 'Damp Spots on Ceiling/Floors', 'Hissing Sound Inside Walls', 'Musty Mildew Smell'],
    features: ['Zero-Damage Acoustic Detection', 'Thermal Infrared Scans', 'Copper & PEX Repairs', 'Slab Leak Specialists']
  },
  {
    id: 'water-heater',
    title: 'Water Heater Repair & Installation',
    category: 'installation',
    shortDesc: 'Same-day repair and energy-efficient tankless or traditional water heater replacements.',
    fullDesc: 'No hot water? We troubleshoot heating elements, faulty thermostats, sacrificial anode rods, and pressure relief valves. When replacement is needed, we install top-tier energy-star tank and tankless systems that save up to 40% on heating costs.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$180 Diagnostic / Tune-up',
    estimatedTime: '2 - 4 Hours',
    commonIssues: ['Lukewarm or Cold Water', 'Rusty or Discolored Water', 'Popping/Banging Tank Sounds', 'Water Pooling Under Tank'],
    features: ['All Major Brands Supported', 'Tankless Upgrades Available', 'Same-Day Installation', '10-Year Tank Warranty']
  },
  {
    id: 'pipe-repair',
    title: 'Pipe Repair & Whole-Home Repiping',
    category: 'repair',
    shortDesc: 'Long-lasting PEX & Copper repiping solutions for corroded, leaking, or noisy water supply lines.',
    fullDesc: 'If your home still runs on galvanized iron pipes or aging polybutylene prone to micro-bursts, whole-house repiping with flexible PEX-A or Type L Copper eliminates low water pressure, rust staining, and catastrophic leak risks permanently.',
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$199 Sectional Repair',
    estimatedTime: 'Half to Multi-Day',
    commonIssues: ['Low Water Pressure Throughout Home', 'Brown or Metallic Tasting Water', 'Frequent Pin-hole Leaks', 'Noisy Water Hammer Banging'],
    features: ['Uponor PEX-A & Rigid Copper', 'Minimal Wall-Opening Technique', 'Pressure Balancing Valves', '25-Year Material Warranty']
  },
  {
    id: 'bathroom-plumbing',
    title: 'Bathroom Plumbing',
    category: 'installation',
    shortDesc: 'Comprehensive shower, vanity, bathtub, and rough-in plumbing for renovations and repairs.',
    fullDesc: 'From upgrading to a luxurious thermostatic rain shower system to resolving stubborn low shower pressure or installing freestanding bathtubs, our master plumbers deliver flawless bathroom fitouts with watertight peace of mind.',
    iconName: 'Bath',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$140 Fixture Service',
    estimatedTime: '2 - 5 Hours',
    commonIssues: ['Dripping Shower Heads', 'Fluctuating Water Temperatures', 'Tub Drain Not Sealing', 'Remodeling Rough-Ins'],
    features: ['Pressure Balanced Cartridges', 'Custom Tile-Ready Pan Drains', 'Code-Compliant Venting', 'Designer Trim Installation']
  },
  {
    id: 'kitchen-plumbing',
    title: 'Kitchen Plumbing & Disposals',
    category: 'repair',
    shortDesc: 'Garbage disposal repair, undermount sink hookups, dishwasher lines, and ice maker feeds.',
    fullDesc: 'Keep the heart of your home flowing smoothly. We fix jammed or humming garbage disposals, install high-neck commercial-style faucets, run secure RO drinking water filtration lines, and hook up smart refrigerators safely.',
    iconName: 'Utensils',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$120 Kitchen Diagnostic',
    estimatedTime: '1 - 3 Hours',
    commonIssues: ['Jammed Garbage Disposal', 'Sink Leaking Into Base Cabinet', 'Dishwasher Drainage Errors', 'Low Sprayer Pressure'],
    features: ['Heavy Duty InSinkErator Installs', 'Braided Stainless Steel Lines', 'Reverse Osmosis Tie-Ins', 'Double-Bowl Trap Assemblies']
  },
  {
    id: 'sewer-line',
    title: 'Sewer Line Services',
    category: 'drain-sewer',
    shortDesc: 'Trenchless pipe lining, rooter cleanout, and main sewer line replacements with video audit.',
    fullDesc: 'Major sewer line issues can jeopardize your entire home sanitary system. We use trenchless CIPP (Cured-In-Place-Pipe) relining technology to rehabilitate damaged underground pipes without excavating your lawn, driveway, or landscaping.',
    iconName: 'ShieldAlert',
    image: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$199 Camera & Locate',
    estimatedTime: '4 - 8 Hours',
    commonIssues: ['Multiple Drains Backing Up at Once', 'Soggy or Lush Patches on Lawn', 'Sewage Smells in Yard', 'Tree Root Intrusion'],
    features: ['Trenchless No-Dig Epoxy Relining', 'HD Color Camera Logging', 'Commercial Grade Root Cutting', 'City Main Tie-in Verified']
  },
  {
    id: 'toilet-repair',
    title: 'Toilet Repair & Replacement',
    category: 'repair',
    shortDesc: 'Fix constantly running toilets, broken flappers, leaking wax rings, and modern dual-flush installs.',
    fullDesc: 'A running toilet can waste over 200 gallons of clean water per day. We replace worn fill valves, decayed wax rings, cracked porcelain, and install ultra-efficient comfort-height dual-flush toilets that never clog.',
    iconName: 'CircleAlert',
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$89 Standard Repair',
    estimatedTime: '1 - 2 Hours',
    commonIssues: ['Toilet Ghost Flushing / Running', 'Water Pooling Around Base', 'Weak or Incomplete Flush', 'Wobbly/Loose Base Anchor'],
    features: ['Premium Fluidmaster Parts', 'Reinforced Wax-Free Gaskets', 'Comfort Height Upgrades', 'Zero Leak Assurance']
  },
  {
    id: 'faucet-fixtures',
    title: 'Faucet & Fixture Installation',
    category: 'installation',
    shortDesc: 'Precision installation for touchless faucets, pot fillers, outdoor hose bibs, and water softeners.',
    fullDesc: 'Elevate your home aesthetics with professional fixture installation. We handle everything from touchless kitchen faucets and thermostatic shower valves to whole-house water softeners and frost-free outdoor spigots.',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1584622781867-1c7f561937ff?auto=format&fit=crop&w=800&q=80',
    startingPrice: '$110 Fixture Install',
    estimatedTime: '1 - 2 Hours',
    commonIssues: ['Corroded Outdoor Spigots', 'Dripping Cartridges', 'Hard Water Mineral Scaling', 'Outdated Fixture Upgrades'],
    features: ['All Designer Brands Handled', 'Water-Saving Aerators Included', 'Frost-Free Outdoor Valves', '1-Year Workmanship Warranty']
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'licensed-insured',
    title: 'Licensed & Fully Insured',
    description: 'Every job is handled by licensed master plumbers with $2M liability protection, guaranteeing code-compliant safety.',
    iconName: 'ShieldCheck',
    badge: 'State Certified'
  },
  {
    id: 'transparent-pricing',
    title: 'Upfront Flat-Rate Pricing',
    description: 'You approve the exact fixed price before we turn a single wrench. No surprise hourly rates, no hidden trip fees.',
    iconName: 'BadgeDollarSign',
    badge: '0 Surprises'
  },
  {
    id: 'rapid-response',
    title: '30-45 Min Rapid Dispatch',
    description: 'Fully stocked service vans strategically stationed across your city ensure we reach your emergency fast.',
    iconName: 'ClockAlert',
    badge: '24/7 Available'
  },
  {
    id: 'quality-workmanship',
    title: 'Guaranteed Workmanship',
    description: 'We back all repairs and parts with a comprehensive warranty. If it is not right, we return and fix it at zero cost.',
    iconName: 'Award',
    badge: '100% Guaranteed'
  },
  {
    id: 'clean-home-promise',
    title: 'Clean Home Promise',
    description: 'Our technicians wear shoe covers, lay protective drop cloths, and leave your home cleaner than when they entered.',
    iconName: 'Sparkles',
    badge: 'Shoe Covers Used'
  },
  {
    id: 'background-checked',
    title: 'Vetted & Friendly Plumbers',
    description: 'Drug-tested, background-checked, and highly courteous professionals you can feel safe welcoming into your home.',
    iconName: 'UserCheck',
    badge: '100% Vetted'
  }
];

export const STATS: StatItem[] = [
  {
    id: 'stat-1',
    label: 'Years in Business',
    value: '10+',
    subtext: 'Dedicated local service',
    iconName: 'Calendar'
  },
  {
    id: 'stat-2',
    label: 'Jobs Completed',
    value: '1,250+',
    subtext: 'Residential & commercial',
    iconName: 'CheckCircle2'
  },
  {
    id: 'stat-3',
    label: 'Emergency Response',
    value: '24/7',
    subtext: 'Always open & answering',
    iconName: 'Clock'
  },
  {
    id: 'stat-4',
    label: 'Customer Rating',
    value: '4.9 ★',
    subtext: 'Over 400+ 5-star reviews',
    iconName: 'Star'
  }
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'proj-1',
    title: 'Tankless Water Heater Conversion',
    category: 'heaters',
    description: 'Removed aging 50-gallon rusty tank and installed high-efficiency Navien tankless system with recirculation line.',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80',
    location: 'Northside District',
    timeframe: 'Completed in 4 Hours',
    details: 'Customer saved 35% on energy bills and gained unlimited continuous hot water.'
  },
  {
    id: 'proj-2',
    title: 'Luxury Master Bathroom Rough-In & Trim',
    category: 'bathroom',
    description: 'Complete replumbing with dual rain showerheads, thermostatic digital mixer, and freestanding soaker tub.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    location: 'Highland Park',
    timeframe: '2-Day Custom Fitout',
    details: 'Pressure tested at 80 PSI with zero pressure drops across simultaneous fixtures.'
  },
  {
    id: 'proj-3',
    title: 'Whole-Home Uponor PEX Repiping',
    category: 'drains-pipes',
    description: 'Replaced failing polybutylene piping throughout a 2,800 sq ft home with minimal wall penetrations.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    location: 'West Valley Suburbs',
    timeframe: 'Completed in 2 Days',
    details: 'Restored optimal 65 PSI water pressure and eliminated persistent discolored water.'
  },
  {
    id: 'proj-4',
    title: 'Commercial Kitchen Grease Trap & Line Jetting',
    category: 'drains-pipes',
    description: '4,000 PSI hydro-jetting cleared 80 feet of heavy grease accumulation in a busy downtown restaurant.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    location: 'Downtown Center',
    timeframe: 'Emergency Overnight Call',
    details: 'Kitchen reopened on schedule the next morning with zero health code disruptions.'
  },
  {
    id: 'proj-5',
    title: 'Designer Matte Black Kitchen Fixture Upgrade',
    category: 'fixtures',
    description: 'Installation of commercial pull-down spray faucet, RO drinking faucet, and quiet 1-HP garbage disposal.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    location: 'South River View',
    timeframe: 'Completed in 2 Hours',
    details: 'Integrated leak-stop sensor underneath sink cabinet for total peace of mind.'
  },
  {
    id: 'proj-6',
    title: 'Trenchless Main Sewer CIPP Relining',
    category: 'drains-pipes',
    description: 'Repaired fractured sewer pipe under a mature oak tree using epoxy pipe relining without digging up the lawn.',
    image: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80',
    location: 'Oakridge Estates',
    timeframe: 'Single Day Install',
    details: 'Saved the homeowner $4,500 in landscaping and driveway restoration costs.'
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'David Richardson',
    location: 'Oakridge District',
    rating: 5,
    date: '2 weeks ago',
    serviceUsed: 'Emergency Burst Pipe Repair',
    reviewText: 'Woke up at 2 AM on a freezing Tuesday to water spraying through our drywall. Called ProFlow and a technician named Marcus arrived in 35 minutes! He shut the line down, replaced the damaged copper section, and helped clean up the water. Lifesavers!',
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-2',
    author: 'Sarah Jenkins',
    location: 'Northside Suburbs',
    rating: 5,
    date: '1 month ago',
    serviceUsed: 'Tankless Water Heater Installation',
    reviewText: 'Our old 15-year-old water heater finally gave out. ProFlow gave us an upfront fixed quote with three clear options. They installed our new tankless unit the same afternoon. Hot showers for our family of 5 without running out!',
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-3',
    author: 'Michael Chang',
    location: 'Downtown Center',
    rating: 5,
    date: '3 weeks ago',
    serviceUsed: 'Hydro-Jetting Drain Cleaning',
    reviewText: 'We had persistent sewer backups that two previous plumbers failed to fix. ProFlow sent a camera down the pipe, showed us the root intrusion on their screen, and hydro-jetted it clean. Very honest, polite, and transparent pricing.',
    verified: true,
    source: 'Yelp'
  },
  {
    id: 'rev-4',
    author: 'Elena Rostova',
    location: 'West Valley',
    rating: 5,
    date: 'Last month',
    serviceUsed: 'Bathroom Remodel Plumbing',
    reviewText: 'Super professional team! They wore boot covers every time they entered our house, laid drop cloths over our hardwood floors, and installed all our new master bath fixtures cleanly. Not a single drip. 10/10 recommendation.',
    verified: true,
    source: 'Google'
  },
  {
    id: 'rev-5',
    author: 'Robert Patterson',
    location: 'Highland Park',
    rating: 5,
    date: '2 months ago',
    serviceUsed: 'Toilet & Faucet Replacement',
    reviewText: 'Booked online through their quote form and received a call confirming my appointment in under 10 minutes. The plumber arrived on time, was upfront about the parts cost, and finished within an hour. Outstanding service.',
    verified: true,
    source: 'Direct'
  },
  {
    id: 'rev-6',
    author: 'Amanda Collins',
    location: 'Riverdale Heights',
    rating: 5,
    date: '3 months ago',
    serviceUsed: 'Slab Leak Detection & Repair',
    reviewText: 'Our water bill spiked unexpectedly by $300. ProFlow used acoustic equipment to find a tiny pinhole leak under our living room slab without breaking random floors. Repaired cleanly in a few hours. Trustworthy and skilled.',
    verified: true,
    source: 'Google'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly can a plumber arrive at my house in an emergency?',
    answer: 'Our average arrival time for emergency calls is between 30 to 45 minutes within our primary service area. Our dispatch team coordinates the closest available van with live GPS tracking.',
    category: 'emergency'
  },
  {
    id: 'faq-2',
    question: 'Do you charge extra for nights, weekends, or holidays?',
    answer: 'We provide clear, upfront pricing before starting any work. For emergency repairs, we disclose all costs upfront before dispatching so you never face predatory after-hours surprise bills.',
    category: 'pricing'
  },
  {
    id: 'faq-3',
    question: 'Are all your plumbers licensed and insured?',
    answer: 'Yes, 100%. Every ProFlow technician is a fully certified journeyman or master plumber, background-checked, and covered by our comprehensive $2,000,000 general liability insurance policy.',
    category: 'general'
  },
  {
    id: 'faq-4',
    question: 'What should I do immediately if a pipe bursts while waiting for your plumber?',
    answer: 'First, locate your main water shutoff valve (usually in the basement, garage, or front meter pit near the street) and turn it clockwise until fully closed. Open an outdoor faucet or lowest sink to relieve remaining pressure, and avoid standing water near electrical outlets.',
    category: 'emergency'
  },
  {
    id: 'faq-5',
    question: 'What warranties do you provide on repairs and new installations?',
    answer: 'We provide a 1-Year Workmanship Warranty on all labor, and pass through full manufacturer warranties (up to 10-25 years on water heaters, pipes, and fixtures). If a problem reoccurs within warranty, we fix it at zero cost.',
    category: 'services'
  },
  {
    id: 'faq-6',
    question: 'How do I get an estimate for non-urgent plumbing work?',
    answer: 'You can submit our quick online quote form or call our office. We provide free transparent estimates and can schedule convenient morning, afternoon, or weekend appointment slots.',
    category: 'pricing'
  }
];

export const SERVICE_AREAS = [
  { name: 'Downtown & Metro Core', zip: '10001 - 10025', status: 'Priority 30-Min Dispatch' },
  { name: 'Northside & Suburbs', zip: '10026 - 10045', status: 'Active Van Nearby' },
  { name: 'West Valley & Hills', zip: '10046 - 10075', status: 'Same-Day Service' },
  { name: 'East Bay & Waterfront', zip: '10076 - 10099', status: 'Priority 30-Min Dispatch' },
  { name: 'South County & Riverdale', zip: '10100 - 10140', status: 'Active Van Nearby' },
  { name: 'Highland Park & Estates', zip: '10141 - 10180', status: 'Same-Day Service' },
];
