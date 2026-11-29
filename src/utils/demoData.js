// Stand-in data for the landing page, used only when the API cannot be reached.
// None of these venues are real, so they cannot be booked.

const SPORT_NAMES = [
  'Badminton', 'Basketball', 'Boxing', 'Cricket', 'Fitness', 'Football',
  'Swimming', 'Table Tennis', 'Tennis', 'Volleyball', 'Yoga'
];

export const DEMO_SPORTS = SPORT_NAMES.map(name => ({ id: `demo-${name}`, name }));

const CITIES = [
  { city: 'Lagos', area: 'Victoria Island' },
  { city: 'Abuja', area: 'Wuse 2' },
  { city: 'Uyo', area: 'Ewet Housing Estate' },
  { city: 'Port Harcourt', area: 'GRA Phase 2' }
];

const VENUE_TYPES = [
  { suffix: 'Sports Arena', price: 15000, sports: ['Football', 'Basketball', 'Volleyball', 'Cricket'] },
  { suffix: 'Racquet Club', price: 8000, sports: ['Tennis', 'Badminton', 'Table Tennis'] },
  { suffix: 'Fitness & Aquatics Centre', price: 10000, sports: ['Swimming', 'Fitness', 'Boxing', 'Yoga'] }
];

const DEMO_FACILITIES = CITIES.flatMap(({ city, area }) =>
  VENUE_TYPES.map(type => ({
    id: `demo-${city}-${type.suffix}`,
    isDemo: true,
    city,
    sports: type.sports,
    name: `${city} ${type.suffix} (Demo)`,
    description: `Demo listing, not a real venue. ${type.sports.join(', ')}.`,
    address: `${area}, ${city}, Nigeria`,
    pricePerHour: type.price,
    averageRating: '0.0'
  }))
);

// An empty city or sport means "any"
export const findDemoFacilities = ({ city, sport } = {}) =>
  DEMO_FACILITIES.filter(f => (!city || f.city === city) && (!sport || f.sports.includes(sport)));
