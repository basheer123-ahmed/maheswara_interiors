const CLIENT_WHATSAPP_NUMBER = '919397663999';

export function buildWhatsappUrl(message) {
  return `https://wa.me/${CLIENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BUSINESS_INFO = {
  name: 'MAHESWARA INTERIORS',
  shortName: 'Maheswara Interiors',
  tagline: 'Transforming Spaces Into Refined, Functional Homes',
  phoneDisplay: '93976 63999',
  phoneHref: 'tel:+919397663999',
  primaryWhatsappUrl: buildWhatsappUrl(
    'Hello Maheswara Interiors, I would like to enquire about interior design services.'
  ),
  locality: 'Dasannapet Main Rd, Jammu Narayana Puram Rural',
  city: 'Vizianagaram',
  state: 'Andhra Pradesh',
  postalCode: '535002',
  address: 'Dasannapet Main Rd, Jammu Narayana Puram Rural, Vizianagaram, Andhra Pradesh 535002',
  serviceAreas: [
    'Dasannapet',
    'Jammu Narayana Puram Rural',
    'Vizianagaram Town',
    'Cantonment',
    'Poolbagh',
    'Kothapeta',
    'Nellimarla',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dasannapet+Main+Rd,+Jammu+Narayana+Puram+Rural,+Vizianagaram,+Andhra+Pradesh+535002',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Dasannapet+Main+Rd,+Jammu+Narayana+Puram+Rural,+Vizianagaram,+Andhra+Pradesh+535002',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Dasannapet+Main+Rd,+Jammu+Narayana+Puram+Rural,+Vizianagaram,+Andhra+Pradesh+535002&t=&z=16&ie=UTF8&iwloc=&output=embed',
  emailPlaceholder: 'Enquire directly on phone or WhatsApp',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact Us', to: '/contact' },
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'woodwork', label: 'Woodwork & Cabinetry' },
  { id: 'finishes', label: 'Walls, Glass & Ceilings' },
  { id: 'technical', label: 'Civil, Utility & Renovation' },
];

export const SERVICES = [
  {
    id: 'modular-kitchens',
    number: '01',
    title: 'Modular Kitchens',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Ergonomic L-shaped, U-shaped, parallel, and island kitchens crafted with durable cabinetry, soft-close hardware, and smart storage layouts.',
    image: '/images/service-modular-kitchen.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Modular Kitchens in Vizianagaram.'),
  },
  {
    id: 'wardrobes',
    number: '02',
    title: 'Wardrobes',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Floor-to-ceiling hinged and sliding wardrobes tailored with organized drawers, lofts, dressing niches, and refined finishes.',
    image: '/images/service-wardrobes.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Wardrobes in Vizianagaram.'),
  },
  {
    id: 'tv-units',
    number: '03',
    title: 'TV Units',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Custom entertainment walls combining fluted wood panelling, stone textures, concealed wiring, and floating storage consoles.',
    image: '/images/service-tv-unit.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about TV Units in Vizianagaram.'),
  },
  {
    id: 'pooja-units',
    number: '04',
    title: 'Pooja Units',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Serene mandir spaces featuring carved jaali work, warm backlit panels, brass accents, and neat bottom utility drawers.',
    image: '/images/service-pooja-unit.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Pooja Units in Vizianagaram.'),
  },
  {
    id: 'crockery-units',
    number: '05',
    title: 'Crockery Units',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Elegant dining display cabinets with glass shutters, warm internal shelf lighting, and spacious buffet storage below.',
    image: '/images/service-crockery-unit.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Crockery Units in Vizianagaram.'),
  },
  {
    id: 'hall-partitions',
    number: '06',
    title: 'Hall Partitions',
    category: 'woodwork',
    categoryLabel: 'Woodwork & Cabinetry',
    description:
      'Architectural room dividers in vertical timber louvers, metal frames, and fluted glass that define living and dining zones.',
    image: '/images/service-hall-partition.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Hall Partitions in Vizianagaram.'),
  },
  {
    id: 'false-ceilings',
    number: '07',
    title: 'False Ceilings',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Architectural gypsum and POP ceiling designs with concealed cove illumination, recessed downlights, and clean lines.',
    image: '/images/service-false-ceilings.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about False Ceilings in Vizianagaram.'),
  },
  {
    id: 'painting-works',
    number: '08',
    title: 'Painting Works',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Smooth putty preparation, luxury emulsion finishes, textured feature walls, and crisp interior & exterior painting.',
    image: '/images/service-painting.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Painting Works in Vizianagaram.'),
  },
  {
    id: 'wallpaper',
    number: '09',
    title: 'Wallpaper',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Curated designer wallpapers, subtle linen textures, and accent wall installations that bring warmth and depth to living spaces.',
    image: '/images/service-wallpaper.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Wallpaper in Vizianagaram.'),
  },
  {
    id: 'blinds-wallpapers',
    number: '10',
    title: 'Blinds & Wallpapers',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Coordinated window blinds, Roman shades, and custom wallcoverings designed to balance natural daylight and privacy.',
    image: '/images/service-blinds-wallpapers.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Blinds & Wallpapers in Vizianagaram.'),
  },
  {
    id: 'glass-works',
    number: '11',
    title: 'Glass Works',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Toughened glass partitions, shower enclosures, balustrades, fluted glass shutters, and custom mirrors fitted with clean hardware.',
    image: '/images/service-glass-works.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Glass Works in Vizianagaram.'),
  },
  {
    id: 'upvc-windows',
    number: '12',
    title: 'UPVC Windows',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Weather-sealed, sound-insulated sliding and casement UPVC window systems built for thermal comfort and low maintenance.',
    image: '/images/service-upvc-windows.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about UPVC Windows in Vizianagaram.'),
  },
  {
    id: 'aluminium-fabrication',
    number: '13',
    title: 'Aluminium Fabrication',
    category: 'finishes',
    categoryLabel: 'Walls, Glass & Ceilings',
    description:
      'Slim-profile anodized aluminium sliding doors, glass partitions, utility enclosures, and durable custom architectural frames.',
    image: '/images/service-aluminium-fabrication.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Aluminium Fabrication in Vizianagaram.'),
  },
  {
    id: 'granite-tiles-works',
    number: '14',
    title: 'Granite & Tiles Works',
    category: 'technical',
    categoryLabel: 'Civil, Utility & Renovation',
    description:
      'Precision flooring, kitchen granite platforms, wall dado cladding, and seamless tile laying for kitchens, baths, and foyers.',
    image: '/images/service-granite-tiles.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Granite & Tiles Works in Vizianagaram.'),
  },
  {
    id: 'electrical-works',
    number: '15',
    title: 'Electrical Works',
    category: 'technical',
    categoryLabel: 'Civil, Utility & Renovation',
    description:
      'Complete concealed wiring, modular switchboards, ambient lighting circuits, and safe load distribution for modern homes.',
    image: '/images/service-electrical.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Electrical Works in Vizianagaram.'),
  },
  {
    id: 'plumbing-works',
    number: '16',
    title: 'Plumbing Works',
    category: 'technical',
    categoryLabel: 'Civil, Utility & Renovation',
    description:
      'Reliable concealed piping, bathroom and kitchen fixture installations, sanitaryware fitting, and utility line upgrades.',
    image: '/images/service-plumbing.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Plumbing Works in Vizianagaram.'),
  },
  {
    id: 'waterproofing-works',
    number: '17',
    title: 'Waterproofing Works',
    category: 'technical',
    categoryLabel: 'Civil, Utility & Renovation',
    description:
      'Protective damp-proofing and waterproofing treatments for terraces, bathrooms, balconies, and external walls.',
    image: '/images/service-waterproofing.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Waterproofing Works in Vizianagaram.'),
  },
  {
    id: 'renovation-works',
    number: '18',
    title: 'Renovation Works',
    category: 'technical',
    categoryLabel: 'Civil, Utility & Renovation',
    description:
      'End-to-end residential remodelling, structural layout updates, flooring replacements, and complete home makeovers.',
    image: '/images/service-renovation.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Renovation Works in Vizianagaram.'),
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'kitchens', label: 'Modular Kitchens' },
  { id: 'living', label: 'Living & TV Units' },
  { id: 'bedrooms', label: 'Bedrooms & Wardrobes' },
  { id: 'pooja', label: 'Pooja Room' },
  { id: 'ceilings', label: 'Ceilings & Lighting' },
  { id: 'partitions', label: 'Partitions & Dining' },
];

export const GALLERY_PROJECTS = [
  {
    id: 'proj-kitchen',
    title: 'Warm Cashmere & Quartz Modular Kitchen',
    category: 'kitchens',
    categoryLabel: 'Modular Kitchens',
    scope: 'Island Cabinetry · Quartz Countertop · Under-Cabinet Lighting',
    description:
      'A spacious modular kitchen combining matte cashmere finishes, veined stone surfaces, and ergonomic tall-unit storage.',
    image: '/images/gallery-kitchen.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the Warm Cashmere & Quartz Modular Kitchen project.'
    ),
  },
  {
    id: 'proj-living-tv',
    title: 'Bookmatched Marble & Fluted Walnut TV Wall',
    category: 'living',
    categoryLabel: 'Living & TV Units',
    scope: 'Living Room · Custom TV Console · Warm Backlighting',
    description:
      'A refined focal wall blending natural stone veining with vertical timber slats and concealed warm ambient illumination.',
    image: '/images/gallery-living-tv.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the Living Room & TV Wall project.'
    ),
  },
  {
    id: 'proj-bedroom',
    title: 'Champagne Glass & Oak Master Suite Wardrobe',
    category: 'bedrooms',
    categoryLabel: 'Bedrooms & Wardrobes',
    scope: 'Master Bedroom · Glass Profile Wardrobe · Wall Panelling',
    description:
      'Full-height tinted glass wardrobe framed in brushed champagne aluminium, paired with soft neutral upholstery and oak accents.',
    image: '/images/gallery-bedroom-wardrobe.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the Master Bedroom & Wardrobe project.'
    ),
  },
  {
    id: 'proj-pooja',
    title: 'Backlit Jaali & Teak Wood Pooja Sanctuary',
    category: 'pooja',
    categoryLabel: 'Pooja Room',
    scope: 'Pooja Unit · Carved Backlit Panel · Storage Base',
    description:
      'A tranquil mandir corner crafted with intricate backlit lattice work, warm teak cabinetry, and traditional brass detailing.',
    image: '/images/gallery-pooja.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the Backlit Jaali & Teak Wood Pooja Sanctuary project.'
    ),
  },
  {
    id: 'proj-ceiling',
    title: 'Layered Gypsum False Ceiling & Cove Illumination',
    category: 'ceilings',
    categoryLabel: 'Ceilings & Lighting',
    scope: 'False Ceiling · Cove LEDs · Architectural Pendant',
    description:
      'Balanced ambient and task lighting layered across a clean stepped false ceiling to elevate open living and dining spaces.',
    image: '/images/gallery-ceiling-lighting.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the False Ceiling & Cove Illumination project.'
    ),
  },
  {
    id: 'proj-partition',
    title: 'Fluted Timber & Brass Dining Hall Partition',
    category: 'partitions',
    categoryLabel: 'Partitions & Dining',
    scope: 'Hall Partition · Dining Zone · Custom Woodwork',
    description:
      'An airy architectural divider using slender wooden slats and brushed brass detailing to separate foyer and dining spaces.',
    image: '/images/gallery-partition-dining.jpg',
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like to enquire about the Dining Hall Partition project.'
    ),
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Modern Residential Interiors',
    description: 'Tailored layouts for apartments, independent houses, and villas.',
  },
  {
    title: 'Crisp Joinery & Detail',
    description: 'Clean modular woodwork, balanced lighting, and durable finishes.',
  },
  {
    title: '18 Trades Under One Roof',
    description: 'Woodwork, ceilings, electrical, plumbing, tiling, and full renovations.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Complete Interior Solutions',
    description:
      'Everything from concept planning and modular woodwork to electrical, plumbing, tiling, glass, and painting coordinated seamlessly.',
  },
  {
    number: '02',
    title: 'Modern and Functional Designs',
    description:
      'Layouts engineered for effortless daily movement, generous storage, natural light, and lasting visual appeal.',
  },
  {
    number: '03',
    title: 'Quality-Focused Work',
    description:
      'Dependable hardware, durable core materials, neat edge finishes, and disciplined workmanship at every stage.',
  },
  {
    number: '04',
    title: 'Multiple Home Improvement Services',
    description:
      'Eighteen specialized interior and renovation trades available under one roof, eliminating the hassle of managing separate contractors.',
  },
  {
    number: '05',
    title: 'Customer-Focused Approach',
    description:
      'Direct communication, tailored recommendations for your budget and space, and responsive support from first enquiry to handover.',
  },
];

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Consultation & Requirement Study',
    description:
      'We listen closely to how you use every room, understand your aesthetic preferences, and evaluate site measurements.',
  },
  {
    step: '02',
    title: 'Layout Planning & Material Selection',
    description:
      'Thoughtful space planning paired with durable laminates, hardware, stone, lighting, and colour palettes suited to your home.',
  },
  {
    step: '03',
    title: 'Coordinated Execution',
    description:
      'Modular woodwork, electrical, plumbing, ceiling, glass, tiling, and painting carried out with careful attention to detail.',
  },
  {
    step: '04',
    title: 'Final Finishing & Handover',
    description:
      'Detailed walkthroughs, hardware alignment checks, and clean finishing so your space is ready to live in comfortably.',
  },
];

export const HOME_FAQS = [
  {
    id: 'faq-services',
    question: 'What interior and home improvement services does Maheswara Interiors offer?',
    answer:
      'We provide 18 specialized services under one roof — starting from modular kitchens, wardrobes, TV units, pooja units, crockery units, and hall partitions to false ceilings, painting, wallpaper, blinds, glass works, UPVC windows, aluminium fabrication, granite & tiles, electrical, plumbing, waterproofing, and complete home renovations.',
  },
  {
    id: 'faq-location',
    question: 'Where is your studio located and which areas do you serve?',
    answer:
      'Our studio is located at Dasannapet Main Rd, Jammu Narayana Puram Rural, Vizianagaram, Andhra Pradesh 535002. We serve homeowners across Vizianagaram — including Dasannapet, Jammu Narayana Puram Rural, Cantonment, Poolbagh, Kothapeta, Nellimarla, and surrounding areas.',
  },
  {
    id: 'faq-single-vs-full',
    question: 'Can I book a single room or individual service instead of a full-home package?',
    answer:
      'Yes. Whether you need only a modular kitchen, custom wardrobes, a backlit pooja unit, false ceiling work, UPVC windows, or a complete 2 BHK / 3 BHK / villa interior transformation, you can enquire for individual services or full turnkey execution.',
  },
  {
    id: 'faq-estimate',
    question: 'How do I get a room-wise cost estimate for my home?',
    answer:
      'Use our interactive Estimator or Scope Planner right on the home page to select your home size (1–4 BHK or Villa), finish tier (Economy, Premium, or Luxury), and required rooms, or message us directly on WhatsApp at 93976 63999 with your floor plan or site measurements.',
  },
  {
    id: 'faq-process',
    question: 'How does your interior design and execution process work?',
    answer:
      'We follow a clear 4-step workflow: (1) Consultation & site measurement study, (2) Layout planning & material/finish selection, (3) Coordinated execution across woodwork, ceilings, electrical, plumbing, tiling, glass & painting, and (4) Final alignment walkthrough and clean handover.',
  },
  {
    id: 'faq-renovation',
    question: 'Do you handle civil, electrical, plumbing, and waterproofing works along with woodwork?',
    answer:
      'Yes. Unlike studios that only handle carpentry, our team coordinates granite & tile works, concealed electrical wiring, plumbing fixtures, terrace/bathroom waterproofing, painting, and complete residential renovations alongside custom modular woodwork.',
  },
];

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'kitchens', label: 'Kitchens & Woodwork' },
  { id: 'living', label: 'Living, Pooja & Ceilings' },
  { id: 'renovation', label: 'Renovation & Planning' },
];

export const BLOG_POSTS = [
  {
    id: 'modular-kitchen-layout-vizianagaram',
    title: 'Choosing the Right Modular Kitchen Layout for Indian Cooking in Vizianagaram',
    category: 'kitchens',
    categoryLabel: 'Kitchens & Woodwork',
    readTime: '4 min read',
    publishedLabel: 'Kitchen Design Guide',
    excerpt:
      'How to pick between L-shaped, U-shaped, and parallel modular kitchens with durable core boards, granite platforms, and soft-close storage.',
    image: '/images/service-modular-kitchen.jpg',
    highlights: [
      'Match L-shaped, parallel, or island layouts to your utility balcony and sink workflow.',
      'Pair moisture-resistant cabinetry around wet zones with easy-clean granite or quartz tops.',
      'Plan dedicated tall units for mixer, pressure cookers, and spice pull-outs early.',
    ],
    body: [
      'Indian kitchens work hard every day — from heavy spice tempering and pressure cooking to daily dishwashing. Before choosing laminate shades, the layout needs to respect the golden work triangle between stove, sink, and refrigerator.',
      'In compact 2 BHK apartments across Vizianagaram, parallel and L-shaped layouts keep walking space open while giving generous base-drawer storage. Larger independent homes and villas benefit from U-shaped counters or breakfast islands.',
      'Equally important is coordinating granite platforms, concealed electrical points for chimneys and appliances, and under-cabinet task lighting before woodwork installation begins.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I read your Modular Kitchen Layout guide and would like to discuss a kitchen design in Vizianagaram.'
    ),
  },
  {
    id: 'sliding-vs-hinged-wardrobes',
    title: 'Sliding vs. Hinged Wardrobes: Maximizing Bedroom Space & Loft Storage',
    category: 'kitchens',
    categoryLabel: 'Kitchens & Woodwork',
    readTime: '3 min read',
    publishedLabel: 'Bedroom Planning',
    excerpt:
      'Compare clearance space, loft access, dressing niches, and warm laminate + wood finishes for master and guest bedrooms.',
    image: '/images/service-wardrobes.jpg',
    highlights: [
      'Choose sliding shutters when bed-to-wardrobe walking clearance is tight.',
      'Pick hinged doors when you want full simultaneous access and internal mirror organizers.',
      'Extend cabinetry up to the ceiling with matching lofts to prevent dust traps.',
    ],
    body: [
      'Wardrobes define how clutter-free a bedroom feels. When a bedroom has narrow walkway clearance beside the bed, smooth sliding shutters save swing space without cramping movement.',
      'Where room width allows, hinged wardrobes remain practical for full-width visibility, sturdy soft-close hinges, and integrated pull-out drawers for sarees, folded wear, and accessories.',
      'Adding a warm walnut dressing niche with concealed mirror lighting blends storage and utility seamlessly in modern Indian bedrooms.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I would like guidance on custom wardrobes for my bedrooms in Vizianagaram.'
    ),
  },
  {
    id: 'pooja-room-partition-ideas',
    title: 'Designing a Peaceful Pooja Unit & Living Hall Partition in Open Homes',
    category: 'living',
    categoryLabel: 'Living, Pooja & Ceilings',
    readTime: '4 min read',
    publishedLabel: 'Sacred & Living Spaces',
    excerpt:
      'Blend carved jaali patterns, warm teak finishes, brass accents, and fluted hall partitions to preserve privacy and natural light.',
    image: '/images/gallery-pooja.jpg',
    highlights: [
      'Use backlit carved jaali panels to create a warm focal glow without harsh glare.',
      'Include deep bottom drawers for lamps, incense, and festival items.',
      'Separate living and dining zones gently using open vertical timber louvers.',
    ],
    body: [
      'Modern apartments often open directly into the living and dining hall, making it challenging to carve out a quiet pooja corner without blocking daylight or airflow.',
      'Vertical timber hall partitions and fluted glass dividers solve this gracefully — giving visual privacy near the main entrance or dining zone while keeping the room airy.',
      'For the mandir unit itself, warm teak finishes paired with subtle backlit lattice panels and brass hardware bring timeless Indian character into contemporary homes.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I am interested in Pooja Unit and Hall Partition designs in Vizianagaram.'
    ),
  },
  {
    id: 'false-ceiling-cove-lighting',
    title: 'False Ceilings & Layered Lighting: Transforming Evening Ambiance',
    category: 'living',
    categoryLabel: 'Living, Pooja & Ceilings',
    readTime: '3 min read',
    publishedLabel: 'Ceilings & Lighting',
    excerpt:
      'Why combining gypsum perimeter coves, warm recessed spotlights, and coordinated TV wall backlighting makes rooms feel larger.',
    image: '/images/service-false-ceilings.jpg',
    highlights: [
      'Keep ceiling drops sleek around the perimeter to preserve full room height.',
      'Layer warm 3000K cove LEDs for relaxation with focused downlights for reading and dining.',
      'Plan electrical wiring points alongside gypsum framing for clean finishes.',
    ],
    body: [
      'Lighting changes how colours, stone textures, and wood grains appear after sunset. A single harsh tubelight flattens even expensive cabinetry.',
      'Stepped gypsum or POP false ceilings hide electrical conduits cleanly while creating soft indirect cove illumination along living room walls and dining tables.',
      'Coordinating your false ceiling plan with TV unit backlighting and ceiling fan placement ensures balanced light with zero dark corners.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I want to enquire about False Ceilings & lighting design in Vizianagaram.'
    ),
  },
  {
    id: 'waterproofing-upvc-renovation',
    title: 'Smart Home Renovation Checklist: Waterproofing, UPVC Windows & Tiling First',
    category: 'renovation',
    categoryLabel: 'Renovation & Planning',
    readTime: '5 min read',
    publishedLabel: 'Renovation Checklist',
    excerpt:
      'Avoid costly rework by sequencing plumbing, electrical, waterproofing, granite & tiles, and UPVC windows before carpentry.',
    image: '/images/service-renovation.jpg',
    highlights: [
      'Complete terrace, bathroom, and external wall waterproofing before putty and painting.',
      'Upgrade to weather-sealed UPVC windows to cut monsoon dampness, dust, and street noise.',
      'Finalize concealed plumbing and electrical routes prior to granite and tile laying.',
    ],
    body: [
      'When renovating an existing independent house or older flat, jumping straight to painting or wardrobes often leads to damp patches or broken tiles later.',
      'The right execution sequence starts with civil corrections, concealed plumbing & electrical upgrades, and thorough waterproofing in bathrooms, balconies, and terraces.',
      'Installing UPVC windows and completing granite and tile works before modular woodwork arrives protects your new cabinetry and delivers a clean, long-lasting finish.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I am planning a home renovation in Vizianagaram and need a site consultation.'
    ),
  },
  {
    id: 'planning-2bhk-3bhk-budget',
    title: 'Planning Your 2 BHK or 3 BHK Interior Budget Under One Roof',
    category: 'renovation',
    categoryLabel: 'Renovation & Planning',
    readTime: '4 min read',
    publishedLabel: 'Budget & Process',
    excerpt:
      'How bundling modular woodwork, ceilings, painting, electrical, and glass works with a single local team saves time and coordination hassle.',
    image: '/images/gallery-living-tv.jpg',
    highlights: [
      'Prioritize high-daily-use zones first: kitchen, master wardrobe, and TV wall.',
      'Compare Economy, Premium, and Luxury finish tiers transparently before ordering materials.',
      'Work with a single Vizianagaram team across all 18 trades to avoid contractor delays.',
    ],
    body: [
      'Homeowners often juggle four or five separate vendors — carpenter, electrician, plumber, painter, and false-ceiling team — causing scheduling clashes and uneven finishes.',
      'Bringing all 18 residential interior and renovation trades under one roof simplifies budgeting, keeps finish palettes consistent, and makes site supervision straightforward.',
      'Use our interactive estimator on the home page or share your 2 BHK / 3 BHK floor plan on WhatsApp to receive a practical room-wise plan tailored to your budget.',
    ],
    whatsappUrl: buildWhatsappUrl(
      'Hello Maheswara Interiors, I want to plan interiors for my 2 BHK / 3 BHK home in Vizianagaram.'
    ),
  },
];
