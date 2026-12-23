import type { DiyGuide, EmergencyContact, MechanicProvider, VehicleProblem } from '@/types';

export const SEED_PROBLEMS: VehicleProblem[] = [
  {
    id: 'flat-tyre',
    title: 'Flat Tyre',
    category: 'Tyre & Wheel',
    description: 'Punctured tyre, rim damage, or spare wheel replacement.',
    serviceType: 'mechanic',
    icon: 'disc-outline',
    estimateMin: 300,
    estimateMax: 700,
    defaultSeverity: 'urgent'
  },
  {
    id: 'dead-battery',
    title: 'Dead Battery',
    category: 'Electrical',
    description: 'Car will not start, jump-start or battery test required.',
    serviceType: 'mechanic',
    icon: 'battery-dead-outline',
    estimateMin: 350,
    estimateMax: 850,
    defaultSeverity: 'urgent'
  },
  {
    id: 'out-of-fuel',
    title: 'Out of Fuel',
    category: 'Fuel',
    description: 'Emergency petrol or diesel delivery right to your spot.',
    serviceType: 'fuel',
    icon: 'flame-outline',
    estimateMin: 250,
    estimateMax: 600,
    defaultSeverity: 'standard'
  },
  {
    id: 'engine-trouble',
    title: 'Engine Trouble',
    category: 'Engine',
    description: 'Overheating, warning light, unusual smoke, or stalling.',
    serviceType: 'mechanic',
    icon: 'warning-outline',
    estimateMin: 500,
    estimateMax: 1500,
    defaultSeverity: 'critical'
  },
  {
    id: 'towing-needed',
    title: 'Towing Needed',
    category: 'Recovery',
    description: 'Flatbed or wheel-lift towing to the nearest service station.',
    serviceType: 'towing',
    icon: 'car-outline',
    estimateMin: 900,
    estimateMax: 2400,
    defaultSeverity: 'critical'
  },
  {
    id: 'locked-out',
    title: 'Locked Out',
    category: 'Access',
    description: 'Keys locked inside cabin or smart key battery failure.',
    serviceType: 'lockout',
    icon: 'key-outline',
    estimateMin: 400,
    estimateMax: 950,
    defaultSeverity: 'standard'
  }
];

export const SEED_MECHANICS: MechanicProvider[] = [
  {
    id: 'mech-01',
    name: 'Apex Rapid Auto Care',
    serviceType: 'mechanic',
    specialties: ['Flat Tyre', 'Dead Battery', 'Engine Diagnostics'],
    rating: 4.9,
    reviewCount: 312,
    phone: '+91 98422 11001',
    latitude: 11.0235,
    longitude: 76.9682,
    basePrice: 299,
    perKmPrice: 25,
    verified: true,
    available: true
  },
  {
    id: 'mech-02',
    name: 'HighwayGuard Towing 24×7',
    serviceType: 'towing',
    specialties: ['Flatbed Tow', 'Accident Recovery', 'Long Distance'],
    rating: 4.8,
    reviewCount: 248,
    phone: '+91 98422 22002',
    latitude: 11.0084,
    longitude: 76.9419,
    basePrice: 799,
    perKmPrice: 45,
    verified: true,
    available: true
  },
  {
    id: 'mech-03',
    name: 'FuelDrop Express',
    serviceType: 'fuel',
    specialties: ['Petrol Delivery', 'Diesel Delivery', 'Jerrycan Seal'],
    rating: 4.7,
    reviewCount: 164,
    phone: '+91 98422 33003',
    latitude: 11.0312,
    longitude: 76.9488,
    basePrice: 199,
    perKmPrice: 20,
    verified: true,
    available: true
  },
  {
    id: 'mech-04',
    name: 'KeySafe Auto Locksmith',
    serviceType: 'lockout',
    specialties: ['Car Unlock', 'Key Fob Battery', 'Zero-Damage Entry'],
    rating: 4.8,
    reviewCount: 129,
    phone: '+91 98422 44004',
    latitude: 11.0121,
    longitude: 76.9794,
    basePrice: 349,
    perKmPrice: 22,
    verified: true,
    available: true
  },
  {
    id: 'mech-05',
    name: 'Kovai Mobile Mechanics',
    serviceType: 'mechanic',
    specialties: ['Battery Jump-Start', 'Alternator Check', 'Coolant Leak'],
    rating: 4.6,
    reviewCount: 203,
    phone: '+91 98422 55005',
    latitude: 11.0415,
    longitude: 76.9921,
    basePrice: 259,
    perKmPrice: 22,
    verified: true,
    available: true
  },
  {
    id: 'mech-06',
    name: 'SafeLift Roadside Tow',
    serviceType: 'towing',
    specialties: ['Two-Wheeler Tow', 'SUV Flatbed', 'Night Recovery'],
    rating: 4.5,
    reviewCount: 91,
    phone: '+91 98422 66006',
    latitude: 10.9962,
    longitude: 76.9605,
    basePrice: 699,
    perKmPrice: 40,
    verified: false,
    available: true
  }
];

export const SEED_DIY_GUIDES: DiyGuide[] = [
  {
    id: 'diy-flat-tyre',
    title: 'How to Change a Flat Tyre',
    category: 'Tyre & Wheel',
    difficulty: 'Moderate',
    durationMinutes: 20,
    safetyWarning: 'Never change a tyre on an active lane or soft slope. Turn on hazard lights and place a warning triangle 10–15 m behind the vehicle.',
    toolsRequired: ['Spare tyre', 'Car jack', 'Lug wrench', 'Wheel chocks', 'Reflective triangle'],
    steps: [
      { stepNumber: 1, title: 'Pull over safely', instruction: 'Move onto flat, solid ground well away from moving traffic. Switch on hazard lights and engage the handbrake.' },
      { stepNumber: 2, title: 'Block the opposite wheels', instruction: 'Place wheel chocks or heavy stones behind/in front of the diagonally opposite tyre to stop rolling.' },
      { stepNumber: 3, title: 'Loosen lug nuts slightly', instruction: 'Before lifting the car, turn each lug nut half a turn counter-clockwise while the tyre still grips the ground.' },
      { stepNumber: 4, title: 'Lift with the jack', instruction: 'Position the jack under the reinforced frame notch specified in your manual and raise the car until the flat tyre clears the road by 10–15 cm.', warning: 'Never place any part of your body underneath a car supported only by a jack.' },
      { stepNumber: 5, title: 'Swap and hand-tighten', instruction: 'Remove the flat tyre, slide the spare onto the studs, and tighten the lug nuts by hand in a star pattern.' },
      { stepNumber: 6, title: 'Lower and torque tightly', instruction: 'Lower the vehicle fully, tighten the lug nuts firmly in a star sequence, and check spare tyre pressure at the nearest station.' }
    ]
  },
  {
    id: 'diy-dead-battery',
    title: 'Jump-Starting a Dead Battery',
    category: 'Electrical',
    difficulty: 'Caution',
    durationMinutes: 15,
    safetyWarning: 'Inspect batteries for cracks, bulging, or acid leaks before jumping. Do NOT attempt to jump-start a damaged battery.',
    toolsRequired: ['Jumper cables', 'Donor vehicle (12V)', 'Insulated gloves'],
    steps: [
      { stepNumber: 1, title: 'Align vehicles safely', instruction: 'Park the donor vehicle close enough for cables to reach without the cars touching. Turn both ignitions OFF.' },
      { stepNumber: 2, title: 'Connect Red (+) to Dead Battery', instruction: 'Clamp one red clip firmly onto the positive (+) terminal of the dead battery.' },
      { stepNumber: 3, title: 'Connect Red (+) to Donor Battery', instruction: 'Clamp the other red clip onto the positive (+) terminal of the working donor battery.' },
      { stepNumber: 4, title: 'Connect Black (-) to Donor Battery', instruction: 'Attach one black clip to the negative (-) terminal of the working battery.' },
      { stepNumber: 5, title: 'Ground Black (-) on Dead Car', instruction: 'Attach the final black clip to an unpainted metal bolt or engine bracket away from the dead battery.', warning: 'Attaching near the battery may ignite stray hydrogen gas sparks.' },
      { stepNumber: 6, title: 'Start and let idle', instruction: 'Start the donor car, wait 2 minutes, then start your vehicle. Remove cables in exact reverse order and drive for 15–20 minutes.' }
    ]
  },
  {
    id: 'diy-overheating',
    title: 'Overheating Engine Safety Steps',
    category: 'Engine',
    difficulty: 'Caution',
    durationMinutes: 25,
    safetyWarning: 'NEVER open a hot radiator cap. Pressurized steam and boiling coolant can cause severe burns.',
    toolsRequired: ['Clean cloth/towel', 'Coolant or distilled water', 'Hazard triangle'],
    steps: [
      { stepNumber: 1, title: 'Turn off A/C, turn on cabin heat', instruction: 'Briefly turning the heater to high helps draw heat away from the engine while you look for a safe pull-off spot.' },
      { stepNumber: 2, title: 'Stop and switch off engine', instruction: 'Pull onto the shoulder, turn on hazard lights, and shut down the engine immediately if the needle hits red or steam appears.' },
      { stepNumber: 3, title: 'Wait at least 20–30 minutes', instruction: 'Stay clear of the hood until temperature gauge cools and all hissing stops.' },
      { stepNumber: 4, title: 'Inspect coolant reservoir', instruction: 'Once cool, check the translucent overflow tank level. Only top up carefully if below MIN; call a mechanic if leaks are visible.' }
    ]
  },
  {
    id: 'diy-safety-checklist',
    title: 'Roadside Emergency Safety Checklist',
    category: 'Safety',
    difficulty: 'Easy',
    durationMinutes: 5,
    safetyWarning: 'Your personal safety always comes before your vehicle. On busy highways, wait behind the guardrail.',
    toolsRequired: ['Hazard triangle', 'High-visibility vest', 'Phone flashlight'],
    steps: [
      { stepNumber: 1, title: 'Switch on hazard flashers', instruction: 'Activate hazards immediately as you slow down toward the shoulder.' },
      { stepNumber: 2, title: 'Exit away from traffic', instruction: 'Use the passenger-side door if stopped beside an active roadway.' },
      { stepNumber: 3, title: 'Share GPS location', instruction: 'Send your exact BreakdownBuddy location payload to a trusted contact before starting any inspection.' },
      { stepNumber: 4, title: 'Verify arriving mechanic', instruction: 'Confirm the mechanic name and booking code from your tracking screen before handing over keys.' }
    ]
  }
];

export const SEED_CONTACTS: EmergencyContact[] = [
  {
    id: 'contact-01',
    name: 'Priya Sharma',
    relationship: 'Family',
    phone: '+91 98401 12345',
    isPrimary: true,
    notifyOnSos: true
  },
  {
    id: 'contact-02',
    name: 'Arun Prakash',
    relationship: 'Friend',
    phone: '+91 99402 67890',
    isPrimary: false,
    notifyOnSos: true
  }
];
