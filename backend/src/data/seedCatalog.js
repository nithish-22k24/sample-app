const SEED_PROBLEMS = [
  { id: 'flat-tyre', title: 'Flat Tyre', category: 'Tyre & Wheel', description: 'Punctured tyre or spare wheel swap.', serviceType: 'mechanic', icon: 'disc-outline', estimateMin: 300, estimateMax: 700, defaultSeverity: 'urgent' },
  { id: 'dead-battery', title: 'Dead Battery', category: 'Electrical', description: 'Jump-start or battery test.', serviceType: 'mechanic', icon: 'battery-dead-outline', estimateMin: 350, estimateMax: 850, defaultSeverity: 'urgent' },
  { id: 'out-of-fuel', title: 'Out of Fuel', category: 'Fuel', description: 'Emergency petrol or diesel delivery.', serviceType: 'fuel', icon: 'flame-outline', estimateMin: 250, estimateMax: 600, defaultSeverity: 'standard' },
  { id: 'engine-trouble', title: 'Engine Trouble', category: 'Engine', description: 'Overheating, smoke, or stalling.', serviceType: 'mechanic', icon: 'warning-outline', estimateMin: 500, estimateMax: 1500, defaultSeverity: 'critical' },
  { id: 'towing-needed', title: 'Towing Needed', category: 'Recovery', description: 'Flatbed or wheel-lift towing.', serviceType: 'towing', icon: 'car-outline', estimateMin: 900, estimateMax: 2400, defaultSeverity: 'critical' },
  { id: 'locked-out', title: 'Locked Out', category: 'Access', description: 'Keys locked inside cabin.', serviceType: 'lockout', icon: 'key-outline', estimateMin: 400, estimateMax: 950, defaultSeverity: 'standard' }
];

const SEED_MECHANICS = [
  { id: 'mech-01', name: 'Apex Rapid Auto Care', serviceType: 'mechanic', specialties: ['Flat Tyre', 'Dead Battery', 'Engine Diagnostics'], rating: 4.9, reviewCount: 312, phone: '+91 98422 11001', latitude: 11.0235, longitude: 76.9682, basePrice: 299, perKmPrice: 25, verified: true, available: true },
  { id: 'mech-02', name: 'HighwayGuard Towing 24x7', serviceType: 'towing', specialties: ['Flatbed Tow', 'Accident Recovery', 'Long Distance'], rating: 4.8, reviewCount: 248, phone: '+91 98422 22002', latitude: 11.0084, longitude: 76.9419, basePrice: 799, perKmPrice: 45, verified: true, available: true },
  { id: 'mech-03', name: 'FuelDrop Express', serviceType: 'fuel', specialties: ['Petrol Delivery', 'Diesel Delivery', 'Jerrycan Seal'], rating: 4.7, reviewCount: 164, phone: '+91 98422 33003', latitude: 11.0312, longitude: 76.9488, basePrice: 199, perKmPrice: 20, verified: true, available: true },
  { id: 'mech-04', name: 'KeySafe Auto Locksmith', serviceType: 'lockout', specialties: ['Car Unlock', 'Key Fob Battery', 'Zero-Damage Entry'], rating: 4.8, reviewCount: 129, phone: '+91 98422 44004', latitude: 11.0121, longitude: 76.9794, basePrice: 349, perKmPrice: 22, verified: true, available: true },
  { id: 'mech-05', name: 'Kovai Mobile Mechanics', serviceType: 'mechanic', specialties: ['Battery Jump-Start', 'Alternator Check', 'Coolant Leak'], rating: 4.6, reviewCount: 203, phone: '+91 98422 55005', latitude: 11.0415, longitude: 76.9921, basePrice: 259, perKmPrice: 22, verified: true, available: true }
];

const SEED_DIY_GUIDES = [
  {
    id: 'diy-flat-tyre',
    title: 'How to Change a Flat Tyre',
    category: 'Tyre & Wheel',
    difficulty: 'Moderate',
    durationMinutes: 20,
    safetyWarning: 'Never change a tyre in an active lane. Turn on hazard lights first.',
    toolsRequired: ['Spare tyre', 'Car jack', 'Lug wrench'],
    steps: [
      { stepNumber: 1, title: 'Pull over safely', instruction: 'Move onto flat ground and engage the handbrake.' },
      { stepNumber: 2, title: 'Loosen lug nuts', instruction: 'Turn each lug nut half a turn counter-clockwise before lifting.' },
      { stepNumber: 3, title: 'Lift and replace', instruction: 'Raise using the reinforced frame point and swap with the spare.' }
    ]
  },
  {
    id: 'diy-dead-battery',
    title: 'Jump-Starting a Dead Battery',
    category: 'Electrical',
    difficulty: 'Caution',
    durationMinutes: 15,
    safetyWarning: 'Never jump-start a cracked or leaking battery.',
    toolsRequired: ['Jumper cables', 'Donor 12V vehicle'],
    steps: [
      { stepNumber: 1, title: 'Connect positive (+)', instruction: 'Clamp red to dead (+) then donor (+).' },
      { stepNumber: 2, title: 'Connect negative (-)', instruction: 'Clamp black to donor (-) then ground metal on dead car.' }
    ]
  }
];

module.exports = { SEED_PROBLEMS, SEED_MECHANICS, SEED_DIY_GUIDES };
