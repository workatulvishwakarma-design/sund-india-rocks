// ============================================================
// SG GROUP — SITE CONSTANTS & PREMIUM CONTENT
// ============================================================

export const SITE_CONFIG = {
  name: 'SG Group',
  tagline: 'Global Granite. Uncompromised Excellence.',
  description: 'One of India\'s most credible granite suppliers — 8 factories, 45+ colours, serving 120+ clients across 15+ nations.',
  url: 'https://sggroup.com',
  email: 'info@sggroup.com',
  phone: '+91 98765 43210',
  address: 'Jalore, Rajasthan, India',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Collection', href: '/collection' },
  { label: 'Quality', href: '/quality' },
  { label: 'Global Presence', href: '/global' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
] as const;

// ── Statistics ──
export const STATS = [
  { value: 2000, label: 'Founded', suffix: '' },
  { value: 8, label: 'Manufacturing Facilities', suffix: '' },
  { value: 45, label: 'Granite Varieties', suffix: '+' },
  { value: 120, label: 'Global Clients', suffix: '+' },
  { value: 15, label: 'Nations Served', suffix: '+' },
] as const;

// ── Hero Section ──
export const HERO = {
  tag: 'Since 2000',
  headline: 'Granite Mastery,\nGlobal Scale.',
  subtext: 'India\'s premier granite solutions provider — delivering precision-processed natural stone to architects, developers, and distributors across 15+ nations.',
  cta: 'Explore Our Collection',
  ctaSecondary: 'Start a Conversation',
} as const;

// ── Brand Introduction ──
export const BRAND_INTRO = {
  tag: 'Who We Are',
  headline: 'From Quarry to Continent.',
  description: 'SG Group has evolved from a focused granite tile manufacturer — founded in 2000 — into one of India\'s most trusted one-stop granite solutions providers. With eight advanced manufacturing facilities, proprietary quarries, and an extensive network of quarry partners, we deliver consistency, scale, and quality that global clients rely on.',
  highlight: 'We don\'t just supply granite. We engineer trust at every stage — from raw block extraction to the final polished surface.',
} as const;

// ── Granite Collection ──
export const GRANITE_CATEGORIES = [
  { name: 'Premium Black', count: 8 },
  { name: 'Classic Grey', count: 7 },
  { name: 'Warm Beige', count: 6 },
  { name: 'Rich Red', count: 5 },
  { name: 'Natural White', count: 6 },
  { name: 'Exotic Multi', count: 8 },
  { name: 'Galaxy Range', count: 5 },
] as const;

export const GRANITE_PRODUCTS = [
  {
    id: 'absolute-black',
    name: 'Absolute Black',
    category: 'Premium Black',
    origin: 'Karnataka, India',
    finish: ['Polished', 'Honed', 'Flamed', 'Brushed'],
    description: 'An iconic deep black granite with minimal grain — prized globally for its unmatched uniformity and architectural versatility.',
    color: '#1a1a1a',
    image: '/image-3/DSC04172.webp',
  },
  {
    id: 'steel-grey',
    name: 'Steel Grey',
    category: 'Classic Grey',
    origin: 'Andhra Pradesh, India',
    finish: ['Polished', 'Leathered', 'Flamed'],
    description: 'A sophisticated steel-toned granite with subtle crystalline movement — perfectly suited for contemporary architectural applications.',
    color: '#5A5A5A',
    image: '/image-3/DSC04136.webp',
  },
  {
    id: 'ivory-fantasy',
    name: 'Ivory Fantasy',
    category: 'Warm Beige',
    origin: 'Rajasthan, India',
    finish: ['Polished', 'Honed'],
    description: 'A refined ivory-toned granite with warm flowing veins — ideal for luxurious countertops and statement flooring.',
    color: '#D4C5AA',
    image: '/image-3/DSC04066.webp',
  },
  {
    id: 'imperial-red',
    name: 'Imperial Red',
    category: 'Rich Red',
    origin: 'Rajasthan, India',
    finish: ['Polished', 'Flamed'],
    description: 'A vibrant deep crimson granite with bold character — a statement material for facades and monumental projects.',
    color: '#8B2500',
    image: '/image-3/DSC04070.webp',
  },
  {
    id: 'kashmir-white',
    name: 'Kashmir White',
    category: 'Natural White',
    origin: 'Tamil Nadu, India',
    finish: ['Polished', 'Honed', 'Brushed'],
    description: 'An elegant white granite interspersed with grey and garnet speckles — globally beloved for residential and commercial surfaces.',
    color: '#E5E0D8',
    image: '/image-3/DSC03915.webp',
  },
  {
    id: 'blue-pearl',
    name: 'Blue Pearl',
    category: 'Exotic Multi',
    origin: 'Andhra Pradesh, India',
    finish: ['Polished'],
    description: 'A mesmerising blue-grey granite with iridescent feldspar crystals that catch light — the epitome of exotic luxury.',
    color: '#4A5A6A',
    image: '/image-3/DSC03868.webp',
  },
  {
    id: 'black-galaxy',
    name: 'Black Galaxy',
    category: 'Galaxy Range',
    origin: 'Andhra Pradesh, India',
    finish: ['Polished', 'Honed'],
    description: 'An iconic black granite scattered with gold and bronze flecks — a perennial favourite for premium architectural projects worldwide.',
    color: '#2B2B2B',
    image: '/image-3/DSC04170.webp',
  },
  {
    id: 'tan-brown',
    name: 'Tan Brown',
    category: 'Warm Beige',
    origin: 'Andhra Pradesh, India',
    finish: ['Polished', 'Leathered'],
    description: 'A rich brown granite with flowing patterns of black and grey — delivering warmth and depth to any built environment.',
    color: '#6B4E3D',
    image: '/image-3/DSC03910.webp',
  },
  {
    id: 'moon-white',
    name: 'Moon White',
    category: 'Natural White',
    origin: 'Rajasthan, India',
    finish: ['Polished', 'Honed', 'Flamed'],
    description: 'A serene white granite with delicate grey veining — an understated yet refined choice for modern minimalist interiors.',
    color: '#E8E4DC',
    image: '/image-3/DSC03892.webp',
  },
  {
    id: 'new-imperial-red',
    name: 'New Imperial Red',
    category: 'Rich Red',
    origin: 'Rajasthan, India',
    finish: ['Polished', 'Flamed'],
    description: 'A richer, deeper expression of imperial red granite — bold, commanding, and perfect for high-impact architectural statements.',
    color: '#7A1F0F',
    image: '/image-3/DSC04124.webp',
  },
  {
    id: 'viscon-white',
    name: 'Viscon White',
    category: 'Natural White',
    origin: 'Rajasthan, India',
    finish: ['Polished', 'Honed'],
    description: 'A dynamic white granite with dramatic grey-brown directional veining — a designer favourite for statement surfaces.',
    color: '#DAD3C8',
    image: '/image-3/DSC03932.webp',
  },
  {
    id: 'cat-eye',
    name: 'Cat Eye',
    category: 'Galaxy Range',
    origin: 'Andhra Pradesh, India',
    finish: ['Polished'],
    description: 'An eye-catching granite displaying brilliant golden specks across deep charcoal — captivating and distinctive.',
    color: '#3C3C3C',
    image: '/image-3/DSC03943.webp',
  },
] as const;

// ── Infrastructure ──
export const INFRASTRUCTURE = {
  tag: 'Operational Strength',
  headline: 'Precision at Every Stage.',
  description: 'Eight state-of-the-art manufacturing facilities equipped with advanced machinery sourced from Italy, Germany, India, and China — ensuring world-class processing, consistency, and scale.',
  facilities: [
    {
      name: 'Gang Saw Plant',
      description: 'High-capacity block cutting with Italian multi-blade technology for precise slab extraction and minimal material waste.',
      capacity: '200+ blocks/month',
    },
    {
      name: 'Multi-Wire Plant',
      description: 'Diamond wire cutting systems from Italy enabling high-speed, precision slab production with exceptional surface quality.',
      capacity: '150+ blocks/month',
    },
    {
      name: 'Polishing Line',
      description: 'Automated polishing lines with German-engineered calibration heads achieving mirror-finish surfaces consistently.',
      capacity: '5000+ sqm/day',
    },
    {
      name: 'Edge Cutting Unit',
      description: 'CNC-controlled edge profiling and cutting systems for custom sizes, shapes, and installations.',
      capacity: 'Custom production',
    },
    {
      name: 'Resin Treatment Plant',
      description: 'Advanced resin application and treatment ensuring structural reinforcement and enhanced aesthetics.',
      capacity: 'Full slab capacity',
    },
    {
      name: 'Quality Control Lab',
      description: 'Comprehensive material testing and quality inspection ensuring every slab meets international standards.',
      capacity: '100% inspection',
    },
  ],
} as const;

// ── Quarry Strength ──
export const QUARRY = {
  tag: 'Sourcing Excellence',
  headline: 'Rooted in the Earth.',
  description: 'Our strength begins at the source. With proprietary quarries and an extensive network of trusted quarry partners across India\'s premier granite regions, SG Group ensures consistent material quality, reliable supply, and competitive procurement — the foundation of long-term client trust.',
  points: [
    'Own quarry operations across key granite regions',
    'Established network of 20+ quarry partners',
    'Direct block procurement advantage',
    'Consistent colour, texture, and quality control',
    'Reliable year-round material availability',
  ],
} as const;

// ── Quality & Technology ──
export const QUALITY = {
  tag: 'Precision Engineering',
  headline: 'Where Technology Meets Stone.',
  description: 'We leverage world-class machinery and rigorous quality protocols to transform raw granite blocks into precision-processed slabs that meet the exacting standards of global markets.',
  pillars: [
    {
      title: 'Italian Cutting Systems',
      description: 'Gang saws and multi-wire machines from leading Italian manufacturers deliver slab precision that sets the global benchmark.',
    },
    {
      title: 'German Polishing Technology',
      description: 'Automated calibration and polishing lines engineered in Germany ensure consistent mirror-finish surfaces across entire production runs.',
    },
    {
      title: 'Advanced Resin Processing',
      description: 'State-of-the-art resin treatment systems strengthen material integrity and enhance visual depth for premium applications.',
    },
    {
      title: 'Quality Inspection Protocol',
      description: 'Multi-stage quality control — from block selection through final packaging — ensures zero-compromise consistency in every shipment.',
    },
  ],
} as const;

// ── Global Presence ──
export const GLOBAL = {
  tag: 'Worldwide Reach',
  headline: 'Trusted Across Borders.',
  description: 'From South Asia to Europe, the Middle East to the Americas — SG Group granite reaches projects and partners in over 15 nations. Our export-ready operations, compliance standards, and logistics expertise make us a preferred partner for international buyers.',
  regions: [
    { name: 'Middle East', countries: ['UAE', 'Saudi Arabia', 'Oman', 'Qatar'] },
    { name: 'Europe', countries: ['United Kingdom', 'Germany', 'Italy', 'France'] },
    { name: 'Asia Pacific', countries: ['Australia', 'Singapore', 'Japan'] },
    { name: 'Americas', countries: ['United States', 'Canada', 'Brazil'] },
    { name: 'Africa', countries: ['South Africa', 'Kenya'] },
  ],
} as const;

// ── Values ──
export const VALUES = [
  {
    title: 'Uncompromised Quality',
    description: 'Every slab, every shipment, every interaction reflects our obsession with consistency and excellence.',
  },
  {
    title: 'Transparent Operations',
    description: 'Open communication, honest pricing, and clear processes — so our clients always know exactly where they stand.',
  },
  {
    title: 'Long-Term Relationships',
    description: 'We don\'t chase transactions. We build decade-long partnerships anchored in mutual trust and shared success.',
  },
  {
    title: 'Client-Centric Execution',
    description: 'Your specifications, your timelines, your standards — we align our operations around what matters most to you.',
  },
  {
    title: 'Ethical Integrity',
    description: 'Responsible sourcing, fair practices, and sustainable operations underpin everything we do.',
  },
  {
    title: 'Operational Reliability',
    description: 'From quarry to port — our integrated supply chain delivers what we promise, when we promise it.',
  },
] as const;

// ── About Page ──
export const ABOUT = {
  tag: 'Our Story',
  headline: 'Two Decades of Granite Leadership.',
  intro: 'What began in 2000 as a focused granite tile manufacturing venture has grown into one of India\'s most respected granite solutions providers — trusted by over 120 clients in more than 15 nations.',
  story: [
    {
      year: '2000',
      title: 'Foundation',
      description: 'SG Group begins as a dedicated granite tile manufacturer in Rajasthan, India — driven by a clear vision of quality and client-centricity.',
    },
    {
      year: '2005',
      title: 'First Expansion',
      description: 'Growing client demand leads to our first major infrastructure investment — a state-of-the-art gang saw facility for large-format slab production.',
    },
    {
      year: '2010',
      title: 'Global Outreach',
      description: 'We establish our first international trade relationships, beginning our journey as a reliable export partner for granite buyers worldwide.',
    },
    {
      year: '2015',
      title: 'Manufacturing Scale',
      description: 'Six manufacturing facilities now operational — equipped with Italian, German, and Chinese machinery, processing over 45 granite varieties.',
    },
    {
      year: '2020',
      title: 'Market Leadership',
      description: 'Two decades of consistent quality, transparent operations, and client-first execution establish SG Group as a leader in India\'s granite export landscape.',
    },
    {
      year: 'Today',
      title: 'One-Stop Solutions',
      description: 'Eight advanced facilities, proprietary quarries, 45+ granite colours, and partnerships across 15+ nations — delivering complete granite solutions at global scale.',
    },
  ],
  philosophy: 'We believe that true leadership in natural stone is not measured by volume alone — but by the trust, consistency, and excellence embedded in every slab that leaves our facilities.',
} as const;

// ── Projects / Applications ──
export const APPLICATIONS = [
  {
    title: 'Residential',
    description: 'Transforming homes with premium granite surfaces — from kitchen countertops and bathroom vanities to elegant flooring and feature walls.',
    features: ['Kitchen Countertops', 'Bathroom Surfaces', 'Flooring', 'Feature Walls', 'Staircases'],
  },
  {
    title: 'Commercial',
    description: 'Delivering the durability and visual impact that commercial spaces demand — lobbies, reception areas, corporate offices, and retail environments.',
    features: ['Lobby Flooring', 'Reception Desks', 'Office Spaces', 'Retail Interiors'],
  },
  {
    title: 'Hospitality',
    description: 'Creating memorable guest experiences with luxurious granite applications across hotel lobbies, restaurants, spas, and poolside areas.',
    features: ['Hotel Lobbies', 'Restaurant Interiors', 'Spa & Wellness', 'Bar Counters'],
  },
  {
    title: 'Architectural',
    description: 'Supporting bold architectural visions with large-format cladding, facade systems, monumental installations, and landscape elements.',
    features: ['Building Facades', 'Exterior Cladding', 'Monuments', 'Landscape Design'],
  },
] as const;

// ── Contact Page ──
export const CONTACT = {
  tag: 'Get In Touch',
  headline: 'Let\'s Build Something Exceptional.',
  description: 'Whether you\'re an importer, distributor, architect, or project developer — we\'d love to discuss how SG Group can support your granite requirements.',
  details: {
    headquarters: 'SG Group Head Office, Jalore, Rajasthan, India',
    factory: 'Processing Units, RIICO Industrial Area, Rajasthan',
    email: 'info@sggroup.com',
    exportInquiry: 'exports@sggroup.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
  },
} as const;

// ── Footer ──
export const FOOTER = {
  tagline: 'Precision-Processed Natural Stone for the World.',
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Infrastructure', href: '/infrastructure' },
        { label: 'Quality & Technology', href: '/quality' },
        { label: 'Global Presence', href: '/global' },
      ],
    },
    {
      title: 'Products',
      links: [
        { label: 'Granite Collection', href: '/collection' },
        { label: 'Projects & Applications', href: '/projects' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Export Inquiry', href: '/contact' },
      ],
    },
  ],
} as const;
