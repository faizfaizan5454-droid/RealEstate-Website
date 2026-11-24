/**
 * PrimeEstate – Property Data Layer
 * ============================================================
 * This file contains the demo property database and all
 * functions to read/write/filter properties.
 *
 * In production: replace localStorage with real API calls
 * to a Node.js + MongoDB backend.
 * ============================================================
 */

// ── Default Property Database ────────────────────────────────
const DEFAULT_PROPERTIES = [
  {
    id: 'prop-001',
    title: 'Modern 2-Bedroom Apartment',
    type: 'Apartment',
    purpose: 'both',          // 'rent' | 'sale' | 'both'
    status: 'Available',       // 'Available' | 'Rented' | 'Sold'
    location: 'Hayatabad',
    address: 'Phase 5, Sector F, Hayatabad, Peshawar',
    bedrooms: 2,
    bathrooms: 2,
    size: '1,200 sq ft',
    sizeNum: 1200,
    floor: '3rd Floor',
    rentPrice: 40000,          // monthly rent in PKR
    salePrice: 7500000,        // purchase price in PKR
    description: 'A beautifully designed 2-bedroom apartment in the prime Phase 5 area of Hayatabad. Features modern interiors, quality fittings, 24/7 security, backup generator, and covered parking. The apartment enjoys great natural light and cross ventilation. Ideal for small families or working professionals.',
    amenities: ['Backup Generator','Covered Parking','24/7 Security','CCTV Cameras','Elevator','Water Filtration','Gas','Electricity Backup','Balcony'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    ],
    agentId: 'agent-001',
    featured: true,
    addedDate: '2024-10-15',
    views: 342,
  },
  {
    id: 'prop-002',
    title: 'Luxury 3-Bedroom House',
    type: 'House',
    purpose: 'both',
    status: 'Available',
    location: 'DHA Peshawar',
    address: 'DHA Phase 1, Sector B, Peshawar',
    bedrooms: 3,
    bathrooms: 3,
    size: '2,400 sq ft',
    sizeNum: 2400,
    floor: 'Ground Floor',
    rentPrice: 75000,
    salePrice: 18000000,
    description: 'A stunning luxury house in the prestigious DHA Peshawar. This beautifully crafted home offers spacious living areas, a fully equipped modern kitchen, premium tiles, and a lush private lawn. Located in a secure gated community with round-the-clock security patrols and all civic amenities.',
    amenities: ['Private Lawn','Covered Parking x2','24/7 Security','CCTV Cameras','Backup Generator','Bore Water','Gas Pipeline','Store Room','Servant Quarter'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    ],
    agentId: 'agent-002',
    featured: true,
    addedDate: '2024-10-20',
    views: 518,
  },
  {
    id: 'prop-003',
    title: 'Studio Flat – University Road',
    type: 'Studio',
    purpose: 'rent',
    status: 'Available',
    location: 'University Road',
    address: 'Near UET, University Road, Peshawar',
    bedrooms: 0,
    bathrooms: 1,
    size: '450 sq ft',
    sizeNum: 450,
    floor: '2nd Floor',
    rentPrice: 18000,
    salePrice: null,
    description: 'A compact, well-maintained studio flat perfect for students or working singles. Located steps away from the University of Engineering and Technology. The flat includes a kitchenette, attached bathroom, and constant electricity backup. Ideal for someone seeking an affordable place close to the academic hub.',
    amenities: ['Electricity Backup','Water Supply','Gas','Roof Access','Cable TV','Internet Ready'],
    images: [
      'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    ],
    agentId: 'agent-001',
    featured: false,
    addedDate: '2024-11-01',
    views: 189,
  },
  {
    id: 'prop-004',
    title: '1-Bedroom Flat – Saddar',
    type: 'Flat',
    purpose: 'both',
    status: 'Rented',
    location: 'Saddar',
    address: 'Near Cantonment Board, Saddar, Peshawar',
    bedrooms: 1,
    bathrooms: 1,
    size: '700 sq ft',
    sizeNum: 700,
    floor: '1st Floor',
    rentPrice: 25000,
    salePrice: 4500000,
    description: 'A neatly maintained 1-bedroom flat in the heart of Saddar, Peshawar. Central location gives easy access to markets, hospitals, and public transport. The flat features new tile work, fresh paint, and reliable utilities. Currently occupied — available from January 2025.',
    amenities: ['Water Supply','Gas','Electricity','Street Parking','Close to Market','Near Hospital'],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
      'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80',
    ],
    agentId: 'agent-003',
    featured: false,
    addedDate: '2024-09-10',
    views: 203,
  },
  {
    id: 'prop-005',
    title: 'Commercial Shop – University Road',
    type: 'Commercial Property',
    purpose: 'both',
    status: 'Available',
    location: 'University Road',
    address: 'Main University Road, Ground Floor, Peshawar',
    bedrooms: 0,
    bathrooms: 1,
    size: '600 sq ft',
    sizeNum: 600,
    floor: 'Ground Floor',
    rentPrice: 55000,
    salePrice: 12000000,
    description: 'A prime commercial shop on the busiest stretch of University Road. Excellent footfall, ideal for retail, office setup, or a medical clinic. The property has high ceilings, two power connections, and an attached washroom. Great investment opportunity in a rapidly developing commercial zone.',
    amenities: ['High Foot Traffic','2 Power Connections','Attached Washroom','Signage Space','Loading Bay','CCTV'],
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200586b4ade?w=800&q=80',
    ],
    agentId: 'agent-002',
    featured: true,
    addedDate: '2024-10-28',
    views: 275,
  },
  {
    id: 'prop-006',
    title: '4-Bedroom Family Home – Hayatabad',
    type: 'House',
    purpose: 'sale',
    status: 'Available',
    location: 'Hayatabad',
    address: 'Phase 7, Sector G, Hayatabad, Peshawar',
    bedrooms: 4,
    bathrooms: 4,
    size: '3,200 sq ft',
    sizeNum: 3200,
    floor: 'Ground + 1',
    rentPrice: null,
    salePrice: 25000000,
    description: 'A grand 4-bedroom family residence in the upscale Phase 7, Hayatabad. This two-storey home features a spacious drawing room, formal dining, a large kitchen, and tastefully tiled bathrooms. The upper floor houses all bedrooms including a master suite with walk-in wardrobe. The property includes a double car porch and rooftop.',
    amenities: ['Double Car Porch','Roof Terrace','Master Suite','Walk-in Wardrobe','Servant Quarter','Bore Water','Backup Generator','Smart Locks'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80',
    ],
    agentId: 'agent-004',
    featured: true,
    addedDate: '2024-11-05',
    views: 421,
  },
  {
    id: 'prop-007',
    title: 'Residential Plot – DHA Phase 2',
    type: 'Residential Plot',
    purpose: 'sale',
    status: 'Available',
    location: 'DHA Peshawar',
    address: 'DHA Phase 2, Plot # 142, Peshawar',
    bedrooms: 0,
    bathrooms: 0,
    size: '10 Marla',
    sizeNum: 2250,
    floor: 'Ground',
    rentPrice: null,
    salePrice: 9500000,
    description: 'A prime 10-Marla residential plot in DHA Phase 2, one of the most sought-after residential schemes in Peshawar. Ready for immediate construction with all underground utilities. Facing a wide road, surrounded by well-maintained houses. Registry and NOC are clear — an ideal investment in a secure gated community.',
    amenities: ['Underground Utilities','Wide Road Facing','Registry Clear','Gated Community','Near Park','Near Mosque'],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    ],
    agentId: 'agent-003',
    featured: false,
    addedDate: '2024-11-08',
    views: 196,
  },
  {
    id: 'prop-008',
    title: '2-Bedroom Flat – Saddar',
    type: 'Flat',
    purpose: 'rent',
    status: 'Available',
    location: 'Saddar',
    address: 'Khyber Bazaar Area, Saddar, Peshawar',
    bedrooms: 2,
    bathrooms: 2,
    size: '900 sq ft',
    sizeNum: 900,
    floor: '4th Floor',
    rentPrice: 35000,
    salePrice: null,
    description: 'A clean, freshly renovated 2-bedroom flat in a central Saddar location. Features a spacious living room, two well-proportioned bedrooms, two modern bathrooms, and a fitted kitchen. Located in a building with an elevator and proper security. Perfect for families seeking a central Peshawar address.',
    amenities: ['Elevator','Security Guard','CCTV','Backup Power','Roof Access','Cable TV','Internet Ready'],
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    ],
    agentId: 'agent-001',
    featured: false,
    addedDate: '2024-11-10',
    views: 148,
  },
  {
    id: 'prop-009',
    title: 'Penthouse Suite – University Road',
    type: 'Apartment',
    purpose: 'both',
    status: 'Available',
    location: 'University Road',
    address: 'Premier Heights, University Road, Peshawar',
    bedrooms: 3,
    bathrooms: 3,
    size: '2,800 sq ft',
    sizeNum: 2800,
    floor: 'Top Floor (8th)',
    rentPrice: 110000,
    salePrice: 22000000,
    description: 'An exclusive top-floor penthouse in the prestigious Premier Heights building on University Road. This one-of-a-kind unit features floor-to-ceiling windows, an open-plan living and dining area, a designer kitchen, three en-suite bedrooms, and a large private terrace with stunning views of Peshawar. Premium fixtures throughout.',
    amenities: ['Private Terrace','Floor-to-Ceiling Windows','Designer Kitchen','3 En-Suite Rooms','2 Parking Spots','Concierge','Gym Access','Swimming Pool Access','Smart Home'],
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80',
      'https://images.unsplash.com/photo-1560185008-b033106af5c3?w=800&q=80',
      'https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=800&q=80',
    ],
    agentId: 'agent-004',
    featured: true,
    addedDate: '2024-11-12',
    views: 487,
  },
  {
    id: 'prop-010',
    title: '3-Bedroom House – Saddar',
    type: 'House',
    purpose: 'both',
    status: 'Sold',
    location: 'Saddar',
    address: 'Circular Road Area, Saddar, Peshawar',
    bedrooms: 3,
    bathrooms: 2,
    size: '1,800 sq ft',
    sizeNum: 1800,
    floor: 'Ground Floor',
    rentPrice: 55000,
    salePrice: 10000000,
    description: 'A spacious 3-bedroom single-storey house in the well-established Saddar area. The house features a large covered veranda, a courtyard, and wide rooms. All legal documents are clear. This property has been sold and serves as a reference listing.',
    amenities: ['Covered Veranda','Courtyard','Water Supply','Gas','Electricity','Street Parking'],
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    agentId: 'agent-002',
    featured: false,
    addedDate: '2024-08-20',
    views: 302,
  },
  {
    id: 'prop-011',
    title: '1-Bedroom Apartment – Hayatabad',
    type: 'Apartment',
    purpose: 'rent',
    status: 'Available',
    location: 'Hayatabad',
    address: 'Phase 1, Sector C, Hayatabad, Peshawar',
    bedrooms: 1,
    bathrooms: 1,
    size: '750 sq ft',
    sizeNum: 750,
    floor: '2nd Floor',
    rentPrice: 28000,
    salePrice: null,
    description: 'A neatly kept 1-bedroom apartment in the quiet Phase 1 of Hayatabad. Perfect for couples or individuals. The apartment has a bright open layout, a modern kitchen with built-in cabinets, and an attached bathroom with hot and cold water. Street parking available. Utilities are reliable.',
    amenities: ['Water Supply','Gas','Electricity','Street Parking','Near Bazaar','Near Hospital'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    ],
    agentId: 'agent-003',
    featured: false,
    addedDate: '2024-11-15',
    views: 112,
  },
  {
    id: 'prop-012',
    title: 'Office Space – DHA Commercial',
    type: 'Commercial Property',
    purpose: 'both',
    status: 'Available',
    location: 'DHA Peshawar',
    address: 'DHA Commercial Zone, Phase 1, Peshawar',
    bedrooms: 0,
    bathrooms: 2,
    size: '1,500 sq ft',
    sizeNum: 1500,
    floor: '1st Floor',
    rentPrice: 85000,
    salePrice: 20000000,
    description: 'A fully fitted commercial office space in the thriving DHA Commercial Zone. The layout includes a reception area, 4 cabins, an open office floor, a conference room, and two washrooms. High-speed internet infrastructure is in place. Perfect for a corporate office, professional firm, or service business.',
    amenities: ['4 Separate Cabins','Conference Room','Reception Area','2 Washrooms','Backup Power','Internet Infrastructure','Parking Slots','24/7 Security','Central AC'],
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    ],
    agentId: 'agent-004',
    featured: true,
    addedDate: '2024-11-18',
    views: 231,
  },
];

// ── Default Agents ────────────────────────────────────────────
const DEFAULT_AGENTS = [
  {
    id: 'agent-001',
    name: 'Ahmed Raza Khan',
    role: 'Senior Property Consultant',
    phone: '+92 300 555 1234',
    email: 'ahmed.raza@primeestate.pk',
    whatsapp: '923005551234',
    experience: '8 Years',
    properties: 32,
    bio: 'Ahmed is a seasoned property consultant with 8 years of experience in the Peshawar real estate market. His expertise spans residential apartments and commercial properties across Hayatabad and DHA.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    speciality: 'Residential & Commercial',
    dealsCount: 150,
    rating: 4.9,
  },
  {
    id: 'agent-002',
    name: 'Sana Mehmood',
    role: 'Luxury Properties Specialist',
    phone: '+92 321 555 5678',
    email: 'sana.mehmood@primeestate.pk',
    whatsapp: '923215555678',
    experience: '6 Years',
    properties: 24,
    bio: 'Sana specialises in high-end luxury properties and investment-grade real estate in DHA Peshawar. She has helped over 100 clients find their dream homes and investment properties.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    speciality: 'Luxury & DHA Properties',
    dealsCount: 112,
    rating: 4.8,
  },
  {
    id: 'agent-003',
    name: 'Bilal Hussain',
    role: 'Rental Properties Expert',
    phone: '+92 333 555 9012',
    email: 'bilal.hussain@primeestate.pk',
    whatsapp: '923335559012',
    experience: '5 Years',
    properties: 18,
    bio: 'Bilal focuses on rental properties and helps both landlords and tenants navigate the rental process smoothly. He covers University Road, Saddar, and neighbouring areas extensively.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    speciality: 'Rental & Mid-range Properties',
    dealsCount: 89,
    rating: 4.7,
  },
  {
    id: 'agent-004',
    name: 'Fatima Shah',
    role: 'Investment & Commercial Advisor',
    phone: '+92 345 555 3456',
    email: 'fatima.shah@primeestate.pk',
    whatsapp: '923455553456',
    experience: '7 Years',
    properties: 28,
    bio: 'Fatima is a certified real estate investment advisor who helps high-net-worth individuals and businesses find premium commercial spaces, plots, and investment properties in Peshawar.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    speciality: 'Commercial & Investment',
    dealsCount: 134,
    rating: 4.9,
  },
];

// ── Storage Helpers ───────────────────────────────────────────
/**
 * Load all properties from localStorage (or use defaults).
 * @returns {Array} Array of property objects
 */
function getProperties() {
  try {
    const stored = localStorage.getItem('pe_properties');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  // Seed defaults on first load
  saveProperties(DEFAULT_PROPERTIES);
  return DEFAULT_PROPERTIES;
}

/**
 * Save properties array to localStorage.
 * @param {Array} properties
 */
function saveProperties(properties) {
  try {
    localStorage.setItem('pe_properties', JSON.stringify(properties));
  } catch(e) {
    console.warn('localStorage not available:', e);
  }
}

/**
 * Get a single property by ID.
 * @param {string} id
 * @returns {Object|null}
 */
function getPropertyById(id) {
  return getProperties().find(p => p.id === id) || null;
}

/**
 * Load all agents from localStorage (or use defaults).
 * @returns {Array}
 */
function getAgents() {
  try {
    const stored = localStorage.getItem('pe_agents');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  saveAgents(DEFAULT_AGENTS);
  return DEFAULT_AGENTS;
}

function saveAgents(agents) {
  try {
    localStorage.setItem('pe_agents', JSON.stringify(agents));
  } catch(e) {}
}

function getAgentById(id) {
  return getAgents().find(a => a.id === id) || null;
}

// ── Inquiry Helpers ───────────────────────────────────────────
function getInquiries() {
  try {
    const stored = localStorage.getItem('pe_inquiries');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  return [];
}

function saveInquiry(inquiry) {
  const inquiries = getInquiries();
  inquiry.id = 'inq-' + Date.now();
  inquiry.date = new Date().toISOString();
  inquiry.status = 'Pending';
  inquiries.unshift(inquiry);
  try {
    localStorage.setItem('pe_inquiries', JSON.stringify(inquiries));
  } catch(e) {}
  return inquiry;
}

// ── Computed Statistics ───────────────────────────────────────
/**
 * Calculate real-time dashboard statistics from property data.
 * @returns {Object}
 */
function getStats() {
  const props = getProperties();
  const inquiries = getInquiries();
  return {
    total:         props.length,
    available:     props.filter(p => p.status === 'Available').length,
    rented:        props.filter(p => p.status === 'Rented').length,
    sold:          props.filter(p => p.status === 'Sold').length,
    forRent:       props.filter(p => p.purpose === 'rent' || p.purpose === 'both').length,
    forSale:       props.filter(p => p.purpose === 'sale' || p.purpose === 'both').length,
    featured:      props.filter(p => p.featured).length,
    totalInquiries:          inquiries.length,
    rentalInquiries:         inquiries.filter(i => i.type === 'rent').length,
    purchaseInquiries:       inquiries.filter(i => i.type === 'purchase').length,
    pendingInquiries:        inquiries.filter(i => i.status === 'Pending').length,
  };
}

// ── Filter Engine ─────────────────────────────────────────────
/**
 * Filter properties based on user-selected criteria.
 * All parameters are optional — omit to match all.
 *
 * @param {Object} filters
 * @param {string} [filters.location]   - location area name
 * @param {string} [filters.type]       - property type
 * @param {string} [filters.purpose]    - 'rent' | 'sale'
 * @param {string} [filters.status]     - 'Available' | 'Rented' | 'Sold'
 * @param {number} [filters.bedrooms]   - exact bedroom count (-1 = studio)
 * @param {number} [filters.minPrice]   - minimum price (applies to purpose)
 * @param {number} [filters.maxPrice]   - maximum price
 * @param {string} [filters.query]      - free-text search on title/address/desc
 * @returns {Array}
 */
function filterProperties(filters = {}) {
  let results = getProperties();

  if (filters.location && filters.location !== 'all') {
    results = results.filter(p =>
      p.location.toLowerCase() === filters.location.toLowerCase()
    );
  }

  if (filters.type && filters.type !== 'all') {
    results = results.filter(p =>
      p.type.toLowerCase() === filters.type.toLowerCase()
    );
  }

  if (filters.purpose && filters.purpose !== 'all') {
    results = results.filter(p =>
      p.purpose === filters.purpose || p.purpose === 'both'
    );
  }

  if (filters.status && filters.status !== 'all') {
    results = results.filter(p =>
      p.status.toLowerCase() === filters.status.toLowerCase()
    );
  }

  if (filters.bedrooms !== undefined && filters.bedrooms !== null && filters.bedrooms !== 'all') {
    const bed = parseInt(filters.bedrooms);
    if (bed === -1) {
      results = results.filter(p => p.bedrooms === 0); // Studio
    } else if (bed === 4) {
      results = results.filter(p => p.bedrooms >= 4);  // 4+ Bedrooms
    } else {
      results = results.filter(p => p.bedrooms === bed);
    }
  }

  if (filters.minPrice || filters.maxPrice) {
    results = results.filter(p => {
      // Pick relevant price based on purpose filter
      const price = filters.purpose === 'sale'
        ? p.salePrice
        : (p.rentPrice || p.salePrice);
      if (!price) return false;
      if (filters.minPrice && price < filters.minPrice) return false;
      if (filters.maxPrice && price > filters.maxPrice) return false;
      return true;
    });
  }

  if (filters.query && filters.query.trim()) {
    const q = filters.query.toLowerCase();
    results = results.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q)
    );
  }

  return results;
}

// ── Price Formatting ──────────────────────────────────────────
/**
 * Format a PKR price into a human-readable string.
 * Examples: 25000 → "Rs. 25,000"  |  7500000 → "Rs. 75 Lac"
 * @param {number|null} price
 * @returns {string}
 */
function formatPKR(price) {
  if (!price && price !== 0) return 'N/A';
  if (price >= 10000000) {
    const crore = price / 10000000;
    return `Rs. ${crore % 1 === 0 ? crore : crore.toFixed(1)} Crore`;
  }
  if (price >= 100000) {
    const lac = price / 100000;
    return `Rs. ${lac % 1 === 0 ? lac : lac.toFixed(1)} Lac`;
  }
  return 'Rs. ' + price.toLocaleString('en-PK');
}

/**
 * Format monthly rent with /month suffix.
 * @param {number|null} price
 * @returns {string}
 */
function formatRent(price) {
  if (!price) return 'N/A';
  return formatPKR(price) + '/mo';
}

// ── Property Card HTML ────────────────────────────────────────
/**
 * Generate a property card HTML string.
 * @param {Object} property
 * @returns {string} HTML string
 */
function buildPropertyCard(property) {
  const agent = getAgentById(property.agentId);
  const statusClass = {
    'Available': 'badge-available',
    'Rented': 'badge-rented',
    'Sold': 'badge-sold',
  }[property.status] || 'badge-available';

  const purposeBadge = property.purpose === 'rent'
    ? '<span class="card-badge badge-rent" style="right:14px;left:auto;">For Rent</span>'
    : property.purpose === 'sale'
    ? '<span class="card-badge badge-sale" style="right:14px;left:auto;">For Sale</span>'
    : '<span class="card-badge badge-sale" style="right:14px;left:auto;">Rent & Sale</span>';

  const rentPriceHtml = property.rentPrice
    ? `<div class="price-rent">
        <span class="price-label">Monthly Rent</span>
        <div class="price-value">${formatRent(property.rentPrice)}</div>
       </div>`
    : '';

  const salePriceHtml = property.salePrice
    ? `<div class="price-sale">
        <span class="price-label">Purchase Price</span>
        <div class="price-value">${formatPKR(property.salePrice)}</div>
       </div>`
    : '';

  const bedroomText = property.bedrooms === 0
    ? '<span class="feature-item"><i class="fas fa-couch"></i> Studio</span>'
    : `<span class="feature-item"><i class="fas fa-bed"></i> ${property.bedrooms} Bed</span>`;

  const isDisabled = property.status !== 'Available';

  return `
    <div class="property-card" data-id="${property.id}" data-status="${property.status}">
      <div class="card-image-wrap">
        <img src="${property.images[0]}" alt="${property.title}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'">
        <span class="card-badge ${statusClass}">${property.status}</span>
        ${purposeBadge}
        <span class="card-type-tag">${property.type}</span>
      </div>
      <div class="card-body">
        <div class="card-price">
          ${rentPriceHtml}
          ${salePriceHtml}
        </div>
        <h3 class="card-title" title="${property.title}">${property.title}</h3>
        <div class="card-location">
          <i class="fas fa-map-marker-alt"></i>
          ${property.address}
        </div>
        <div class="card-features">
          ${bedroomText}
          <span class="feature-item"><i class="fas fa-bath"></i> ${property.bathrooms} Bath</span>
          <span class="feature-item"><i class="fas fa-ruler-combined"></i> ${property.size}</span>
        </div>
        <div class="card-footer">
          <div class="card-agent">
            ${agent ? `<img src="${agent.image}" alt="${agent.name}" class="agent-avatar-sm" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'">
            <span class="agent-name-sm">${agent.name}</span>` : ''}
          </div>
          <div class="card-actions">
            <a href="property-details.html?id=${property.id}" class="btn btn-sm btn-primary">
              View Details
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Render an array of properties into a container element.
 * @param {Array}       properties
 * @param {HTMLElement} container
 * @param {boolean}     showEmpty - show empty-state message if no results
 */
function renderProperties(properties, container, showEmpty = true) {
  if (!container) return;
  if (!properties || properties.length === 0) {
    if (showEmpty) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon"><i class="fas fa-search"></i></div>
          <h3 class="empty-title">No Properties Found</h3>
          <p class="empty-text">Try adjusting your search filters to find more properties.</p>
          <button class="btn btn-primary" onclick="clearAllFilters()">Clear Filters</button>
        </div>
      `;
    }
    return;
  }
  container.innerHTML = properties.map(buildPropertyCard).join('');
}

// ── Admin CRUD ────────────────────────────────────────────────
function addProperty(propertyData) {
  const properties = getProperties();
  propertyData.id = 'prop-' + Date.now();
  propertyData.addedDate = new Date().toISOString().split('T')[0];
  propertyData.views = 0;
  if (!propertyData.images || propertyData.images.length === 0) {
    propertyData.images = ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80'];
  }
  properties.push(propertyData);
  saveProperties(properties);
  return propertyData;
}

function updateProperty(id, updatedData) {
  const properties = getProperties();
  const idx = properties.findIndex(p => p.id === id);
  if (idx === -1) return null;
  properties[idx] = { ...properties[idx], ...updatedData };
  saveProperties(properties);
  return properties[idx];
}

function deleteProperty(id) {
  const properties = getProperties().filter(p => p.id !== id);
  saveProperties(properties);
}

function updatePropertyStatus(id, status) {
  return updateProperty(id, { status });
}

// ── Wishlist (localStorage) ───────────────────────────────────
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('pe_wishlist') || '[]'); } catch(e) { return []; }
}
function toggleWishlist(id) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter(i => i !== id);
  } else {
    list.push(id);
  }
  localStorage.setItem('pe_wishlist', JSON.stringify(list));
  return list.includes(id);
}
function isWishlisted(id) {
  return getWishlist().includes(id);
}

// ── Auto-seed on load ─────────────────────────────────────────
// Ensure data is initialized when any page loads
(function init() {
  getProperties();
  getAgents();
})();
