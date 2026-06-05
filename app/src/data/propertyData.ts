export interface Property {
  id: number;
  image: string;
  images: string[];
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  badge: string | null;
  type: 'buy' | 'rent';
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  agent: {
    name: string;
    title: string;
    image: string;
    phone: string;
    email: string;
  };
  mapCoords: {
    lat: number;
    lng: number;
    address: string;
  };
}

export const propertyListings: Property[] = [
  {
    id: 1,
    image: '/images/property-1.jpg',
    images: [
      '/images/property-1.jpg',
      '/images/interior-1.jpg',
      '/images/interior-2.jpg',
      '/images/exterior-1.jpg'
    ],
    name: 'The Vanderbilt Estate',
    location: 'Beacon Hill, Boston',
    price: '$12,500,000',
    beds: 4,
    baths: 5,
    sqft: '6,200',
    badge: 'EXCLUSIVE',
    type: 'buy',
    description: 'This landmark historic brick townhouse stands as a beacon of architectural excellence in the heart of Beacon Hill. The property has been completely reimagined under the direction of AD100 designers, meticulously preserving its late 19th-century facade while introducing state-of-the-art systems and custom modern details. Floor-to-ceiling windows bathe the grand formal living spaces in natural light, framing breathtaking views of the surrounding historical architecture.',
    specs: [
      { label: 'Year Built', value: '1892 (Renovated 2024)' },
      { label: 'Property Status', value: 'Active' },
      { label: 'Garage Spaces', value: '2 Car Attached' },
      { label: 'Climate Control', value: 'Multi-zone Geothermal HVAC' },
      { label: 'HOA Fees', value: '$850 / month' },
      { label: 'Lot Size', value: '0.35 Acres' }
    ],
    features: [
      'Chef\'s Kitchen with Wolf & Sub-Zero Appliances',
      'Private Mahogany Paneled Elevator',
      '800-bottle Temperature-Controlled Wine Cellar',
      'Biometric Smart Home Security System',
      'Landscaped Rooftop Terrace with Boston Skyline Views',
      'Master Bath featuring Calacatta Marble & Heated Floors',
      'Smart Automated Lighting & Window Treatments'
    ],
    agent: {
      name: 'Michael Chen',
      title: 'Senior Partner',
      image: '/images/avatar-1.jpg',
      phone: '(555) 234-5681',
      email: 'm.chen@prestige.com'
    },
    mapCoords: {
      lat: 42.3585,
      lng: -71.0694,
      address: '120 Mount Vernon St, Boston, MA 02108'
    }
  },
  {
    id: 2,
    image: '/images/property-2.jpg',
    images: [
      '/images/property-2.jpg',
      '/images/interior-3.jpg',
      '/images/interior-4.jpg',
      '/images/exterior-2.jpg'
    ],
    name: 'Metropolitan Penthouse',
    location: 'Midtown Manhattan, NY',
    price: '$4,200,000',
    beds: 3,
    baths: 3,
    sqft: '3,800',
    badge: null,
    type: 'buy',
    description: 'Soaring high above Manhattan, this duplex penthouse offers an unparalleled luxury lifestyle. Featuring floor-to-ceiling glass walls, the home showcases panoramic, unobstructed views of the Central Park skyline and East River. Every detail has been curated to reflect the sophistication of urban living, from custom-honed travertine stone floors to hand-built millwork and smart integrated controls.',
    specs: [
      { label: 'Year Built', value: '2019' },
      { label: 'Property Status', value: 'Active' },
      { label: 'Garage Spaces', value: 'Valet Parking' },
      { label: 'Climate Control', value: 'Central Forced Air & Radiated Floors' },
      { label: 'HOA Fees', value: '$1,950 / month' },
      { label: 'Stories', value: 'Duplex (52nd & 53rd floors)' }
    ],
    features: [
      'Private Entry Vestibule & Concierge Services',
      'Custom Boffi Kitchen with Gaggenau Appliances',
      'Double-height Living Room with Floating Staircase',
      'Private Terrace overlooking Central Park',
      'Wellness Suite with Dry Sauna & Steam Shower',
      'Lutron Palladiom Home Automation Touchpads',
      'Integrated Sonos Audio System throughout'
    ],
    agent: {
      name: 'Robert Whitfield',
      title: 'Managing Director',
      image: '/images/avatar-2.jpg',
      phone: '(555) 234-5682',
      email: 'r.whitfield@prestige.com'
    },
    mapCoords: {
      lat: 40.7580,
      lng: -73.9855,
      address: '720 Fifth Ave, New York, NY 10019'
    }
  },
  {
    id: 3,
    image: '/images/property-3.jpg',
    images: [
      '/images/property-3.jpg',
      '/images/interior-2.jpg',
      '/images/interior-4.jpg',
      '/images/exterior-1.jpg'
    ],
    name: 'Harborside Residence',
    location: 'Marina District, SF',
    price: '$3,850,000',
    beds: 4,
    baths: 4,
    sqft: '4,500',
    badge: 'WATERFRONT',
    type: 'buy',
    description: 'Perfectly situated along the Marina waterfront, this modern masterpiece captures panoramic views of the Golden Gate Bridge and San Francisco Bay. The open-plan layout merges clean-lined modernism with warmth, utilizing natural cedar wood panels, structural concrete, and wide-span glass sliders that open out onto wind-sheltered entertaining decks.',
    specs: [
      { label: 'Year Built', value: '2022' },
      { label: 'Property Status', value: 'Active' },
      { label: 'Garage Spaces', value: '3 Car Attached' },
      { label: 'Climate Control', value: 'Zoned Solar Heat Pump' },
      { label: 'HOA Fees', value: 'None' },
      { label: 'Lot Size', value: '0.18 Acres' }
    ],
    features: [
      'Gated Entry with Perimeter Camera Grid',
      'Wind-protected Outdoor Dining Patio with Fire Pit',
      'Rooftop Deck with Panoramic Bay & Bridge Views',
      'Chef\'s Kitchen with Solid Quartz Countertops',
      'Wine Lounge & Custom Wet Bar',
      'Smart Glass Electrochromic Windows',
      'Heated Concrete Floors on Ground Level'
    ],
    agent: {
      name: 'Andrew Torres',
      title: 'Lead Agent',
      image: '/images/avatar-3.jpg',
      phone: '(555) 234-5683',
      email: 'a.torres@prestige.com'
    },
    mapCoords: {
      lat: 37.8037,
      lng: -122.4368,
      address: '2340 Marina Blvd, San Francisco, CA 94123'
    }
  },
  {
    id: 4,
    image: '/images/property-4.jpg',
    images: [
      '/images/property-4.jpg',
      '/images/interior-1.jpg',
      '/images/interior-3.jpg',
      '/images/exterior-2.jpg'
    ],
    name: 'The Heritage Brownstone',
    location: 'Back Bay, Boston',
    price: '$8,750,000',
    beds: 5,
    baths: 6,
    sqft: '5,800',
    badge: 'HISTORIC',
    type: 'buy',
    description: 'A masterpiece of classic Boston architecture, this grand brownstone displays meticulous preservation of plaster moldings, hand-carved fireplace mantels, and curved bay windows. Updated with an eye for modern flow, the home features a spectacular glass atrium extension in the rear that floods the luxury kitchen and garden living areas with light.',
    specs: [
      { label: 'Year Built', value: '1888 (Fully Updated 2023)' },
      { label: 'Property Status', value: 'Active' },
      { label: 'Garage Spaces', value: '2 Car Garage & 1 Off-street Spot' },
      { label: 'Climate Control', value: 'High-Velocity Multi-Zone AC & Steam Heat' },
      { label: 'HOA Fees', value: 'None' },
      { label: 'Stories', value: '4 Levels + Finished Basement' }
    ],
    features: [
      'Double Parlor Living Area with 12ft Ceilings',
      'Restored Wood-burning Fireplaces (5 total)',
      'Rear Garden Courtyard with Water Fountain',
      'Luxury Master Bedroom with Private Dressing Room',
      'At-home Fitness Center & Yoga Studio',
      'Gourmet Kitchen with La Cornue Range',
      'Integrated Security & Multi-room Climate Controls'
    ],
    agent: {
      name: 'Michael Chen',
      title: 'Senior Partner',
      image: '/images/avatar-1.jpg',
      phone: '(555) 234-5681',
      email: 'm.chen@prestige.com'
    },
    mapCoords: {
      lat: 42.3503,
      lng: -71.0778,
      address: '220 Commonwealth Ave, Boston, MA 02116'
    }
  },
  {
    id: 5,
    image: '/images/property-5.jpg',
    images: [
      '/images/property-5.jpg',
      '/images/interior-3.jpg',
      '/images/interior-1.jpg',
      '/images/exterior-1.jpg'
    ],
    name: 'Glass Forest Retreat',
    location: 'Aspen, Colorado',
    price: '$6,200,000',
    beds: 4,
    baths: 4,
    sqft: '5,100',
    badge: null,
    type: 'rent',
    description: 'Tucked away in a private aspen grove, this modern architectural sanctuary balances raw structural beauty with luxurious warmth. Built using exposed steel columns, clear cedar ceilings, and massive glass sliders, the property frame is designed to merge the indoor living space with the surrounding Colorado forest vistas.',
    specs: [
      { label: 'Year Built', value: '2021' },
      { label: 'Property Status', value: 'Available for Long-term Rent' },
      { label: 'Garage Spaces', value: '2 Car Heated Garage' },
      { label: 'Climate Control', value: 'Geothermal Radiant Floor Heating & Humidifiers' },
      { label: 'Rental terms', value: '$22,000 / month (Annual lease)' },
      { label: 'Lot Size', value: '1.8 Acres' }
    ],
    features: [
      'Direct Ski-in / Ski-out Access (Aspen Highlands)',
      '12-person Sunken Hot Tub on Heated Outdoor Deck',
      'Indoor Floating Hearth Fireplace',
      'Premium Chef\'s Kitchen with Walnut Cabinets',
      'Smart Remote-controlled Security & Gate Entry',
      'Ski Prep Mudroom with Boot Warmers',
      'Backup Power Generator System'
    ],
    agent: {
      name: 'Robert Whitfield',
      title: 'Managing Director',
      image: '/images/avatar-2.jpg',
      phone: '(555) 234-5682',
      email: 'r.whitfield@prestige.com'
    },
    mapCoords: {
      lat: 39.1863,
      lng: -106.8175,
      address: '750 Red Mountain Rd, Aspen, CO 81611'
    }
  },
  {
    id: 6,
    image: '/images/property-6.jpg',
    images: [
      '/images/property-6.jpg',
      '/images/interior-2.jpg',
      '/images/interior-4.jpg',
      '/images/exterior-2.jpg'
    ],
    name: 'Villa Toscana',
    location: 'Napa Valley, CA',
    price: '$9,500,000',
    beds: 6,
    baths: 7,
    sqft: '8,400',
    badge: 'EXCLUSIVE',
    type: 'rent',
    description: 'Inspired by the grand agricultural estates of Tuscany, this magnificent Napa Valley retreat occupies 5 acres of private Cabernet vineyards. Constructed with imported reclaimed Italian stone and authentic timber beams, the home offers a rustic yet incredibly refined luxury lifestyle complete with formal gardens, water features, and expansive outdoor loggias.',
    specs: [
      { label: 'Year Built', value: '2018' },
      { label: 'Property Status', value: 'Available for Lease' },
      { label: 'Garage Spaces', value: '4 Car Covered + Motor Court' },
      { label: 'Climate Control', value: 'Zoned Energy-Star HVAC' },
      { label: 'Rental terms', value: '$35,000 / month (Seasonal or Annual)' },
      { label: 'Lot Size', value: '5.2 Acres' }
    ],
    features: [
      'Private Producing Vineyards with Custom Wine Labeling',
      '50ft Solar-heated Outdoor Lap Pool & Pool House',
      'Professional Wine Tasting Room & Cave',
      'Chef\'s Kitchen with Custom Pizza Oven',
      'Detached 2-bedroom Guest Cottage',
      'Bocce Ball Court & Olive Grove Walkways',
      'Smart System with Remote Property Monitoring'
    ],
    agent: {
      name: 'James Harrison',
      title: 'Senior Agent',
      image: '/images/avatar-4.jpg',
      phone: '(555) 234-5684',
      email: 'j.harrison@prestige.com'
    },
    mapCoords: {
      lat: 38.3005,
      lng: -122.2855,
      address: '1420 Silverado Trail, Napa, CA 94558'
    }
  }
];
