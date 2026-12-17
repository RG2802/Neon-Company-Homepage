// All homepage copy lives here so it is easy to review and edit.
// Rule from the brief: no fabricated certifications, statistics, testimonials or claims.
// Everything below describes services and process, never invented numbers.

export const NAV = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Global Network', href: '#network', id: 'network' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const SLIDES = [
  {
    eyebrow: 'Export and Import',
    title: 'Trade across borders with one coordinated partner',
    text: 'Neon connects buyers and suppliers worldwide and manages sourcing, paperwork, customs coordination and delivery, so your shipment moves with fewer hand-offs.',
    chips: ['Export', 'Import', 'Logistics'],
  },
  {
    eyebrow: 'Multi-modal Logistics',
    title: 'Sea, air and land freight planned around your cargo',
    text: 'Choose the mode that fits your timeline and budget, or combine them. We coordinate carriers, warehousing and final delivery from origin to door.',
    chips: ['Sea Freight', 'Air Freight', 'Land Transport'],
  },
  {
    eyebrow: 'Procurement Support',
    title: 'Source from global suppliers with clear communication',
    text: 'From supplier identification to price negotiation support and bulk orders, we help you buy with confidence and keep every step documented.',
    chips: ['Sourcing', 'Negotiation', 'Bulk Orders'],
  },
];

export const MODES = [
  { id: 'sea', label: 'Sea', icon: 'Ship', text: 'Full and part container loads, bulk and project cargo.' },
  { id: 'air', label: 'Air', icon: 'Plane', text: 'Time-critical and high-value shipments.' },
  { id: 'land', label: 'Land', icon: 'Truck', text: 'Road haulage and inland connections to ports and airports.' },
];

export const SERVICES = [
  {
    icon: 'Ship',
    title: 'Sea Freight',
    text: 'Cost-efficient ocean transport for containerised and bulk cargo, with booking, routing and carrier coordination handled for you.',
    points: ['Full and less-than-container loads', 'Port-to-port and door-to-door options', 'Booking and carrier coordination'],
  },
  {
    icon: 'Plane',
    title: 'Air Freight',
    text: 'Fast international transport for urgent, perishable or high-value goods, planned around airline schedules and cargo requirements.',
    points: ['Time-critical shipments', 'Airport-to-airport and door-to-door', 'Airway bill preparation support'],
  },
  {
    icon: 'Truck',
    title: 'Land Transportation',
    text: 'Reliable road movement for first-mile pickups, cross-border haulage and delivery from port or airport to your site.',
    points: ['Pickup from supplier premises', 'Cross-border and inland haulage', 'Final delivery coordination'],
  },
  {
    icon: 'Warehouse',
    title: 'Warehouse and Distribution',
    text: 'Storage and handling partners that hold your cargo safely, consolidate orders and release stock for onward distribution.',
    points: ['Cargo storage and handling', 'Consolidation of multiple orders', 'Distribution scheduling'],
  },
  {
    icon: 'Stamp',
    title: 'Customs Clearance',
    text: 'Coordination of customs formalities at origin and destination, with the right documents prepared before cargo arrives.',
    points: ['Export and import clearance coordination', 'Document checks before filing', 'Status updates during clearance'],
  },
];

export const PRODUCTS = [
  { icon: 'Wheat', title: 'Agricultural Products', text: 'Grains, pulses, spices, fruit, vegetables and other farm commodities.' },
  { icon: 'Cog', title: 'Industrial Machinery', text: 'Machinery, spare parts, tools and equipment for manufacturing and construction.' },
  { icon: 'Shirt', title: 'Textiles and Garments', text: 'Fabrics, yarn, apparel, home textiles and accessories.' },
  { icon: 'Cpu', title: 'Electronics and Electrical Products', text: 'Components, cables, lighting, appliances and electrical equipment.' },
  { icon: 'Layers', title: 'Raw Materials', text: 'Metals, minerals, polymers, chemicals and other industrial inputs.' },
  { icon: 'ShoppingBag', title: 'Consumer Goods', text: 'Household items, personal care products, packaged goods and gifts.' },
  { icon: 'HardHat', title: 'Building Materials', text: 'Tiles, fixtures, hardware, timber and construction supplies.' },
  { icon: 'Package', title: 'Packaging and Printing', text: 'Cartons, containers, labels and printed packaging materials.' },
];

export const PROCUREMENT = [
  { icon: 'Globe', title: 'Global Supplier Sourcing', text: 'We search international markets for manufacturers and traders that match your product, volume and delivery needs.' },
  { icon: 'Package', title: 'Product Procurement', text: 'Tell us the specification and we manage the buying process from first enquiry to confirmed order.' },
  { icon: 'Search', title: 'Supplier Identification', text: 'We shortlist suppliers against your criteria and share their details so you can compare options.' },
  { icon: 'Handshake', title: 'Price Negotiation Support', text: 'We help you request quotations, compare terms and negotiate price, payment and delivery conditions.' },
  { icon: 'ClipboardList', title: 'Purchase Coordination', text: 'Purchase orders, confirmations, production follow-up and handover to shipping are tracked in one place.' },
  { icon: 'Boxes', title: 'Bulk Order Procurement', text: 'Structured sourcing for large and repeat orders, including split deliveries and consolidated shipments.' },
];

export const WHY_PROCUREMENT = [
  { icon: 'BadgeCheck', title: 'Verified supplier information', text: 'Supplier details are reviewed before they are introduced to you.' },
  { icon: 'TrendingDown', title: 'Competitive sourcing opportunities', text: 'Access to several suppliers lets you compare offers instead of relying on one.' },
  { icon: 'Layers', title: 'Multiple product categories', text: 'One network for agriculture, machinery, textiles, electronics, materials and more.' },
  { icon: 'Users', title: 'Professional supplier coordination', text: 'We handle follow-ups, samples and clarifications so your team does not have to.' },
  { icon: 'MessageSquare', title: 'Transparent procurement communication', text: 'Quotes, changes and delays are communicated plainly and in writing.' },
];

export const DOCS = [
  { icon: 'Receipt', title: 'Commercial Invoice', text: 'The primary billing document that describes the goods, value and terms of sale, used for customs valuation.' },
  { icon: 'ClipboardList', title: 'Packing List', text: 'Itemised details of what is in each package, with weights and dimensions, matching the invoice.' },
  { icon: 'Stamp', title: 'Certificate of Origin', text: 'Declares the country where goods were produced, often needed to apply duty rates or trade agreements.' },
  { icon: 'FileText', title: 'Bill of Lading / Airway Bill', text: 'The transport contract and receipt issued by the carrier for sea or air shipments.' },
  { icon: 'FileCheck2', title: 'Export and Import Documentation', text: 'Declarations, permits and licences the shipment needs at origin and destination.' },
  { icon: 'Compass', title: 'Trade Documentation Guidance', text: 'Practical guidance on which documents apply to your product and route, so nothing is missing at the border.' },
];

export const CUSTOMS = [
  { icon: 'Landmark', title: 'Customs Clearance Coordination', text: 'We coordinate with licensed customs brokers and agents to move cargo through clearance.' },
  { icon: 'Scale', title: 'Import / Export Regulations', text: 'Awareness of restrictions, licences and prohibited items that may apply to your goods and route.' },
  { icon: 'ScanLine', title: 'HS Code Classification Support', text: 'Help identifying the Harmonized System code for your product so declarations are consistent.' },
  { icon: 'Calculator', title: 'Duties and Tax Information', text: 'Guidance on how duties and taxes are assessed so you can plan landed cost.' },
  { icon: 'FileCheck2', title: 'Trade Compliance Documentation', text: 'Records and declarations organised so they are ready for customs review.' },
];

export const QUALITY = [
  { icon: 'ClipboardCheck', title: 'Product Quality Inspection', text: 'Goods are checked against the agreed standard before they leave the supplier.' },
  { icon: 'BadgeCheck', title: 'Supplier Quality Verification', text: 'Supplier capability and consistency are reviewed as part of selection.' },
  { icon: 'Ruler', title: 'Product Specification Checks', text: 'Dimensions, materials, labelling and quantities are compared with your order.' },
  { icon: 'PackageCheck', title: 'Packaging Standards', text: 'Packaging requirements are agreed up front to protect cargo in transit.' },
  { icon: 'Eye', title: 'Pre-shipment Inspection Coordination', text: 'We arrange inspections before loading so issues are found while they can still be fixed.' },
  { icon: 'FileText', title: 'Quality Documentation', text: 'Inspection findings and reports are shared with you and kept on file.' },
];

export const CHAIN = [
  { icon: 'Search', title: 'Product Sourcing' },
  { icon: 'Users', title: 'Supplier Coordination' },
  { icon: 'ClipboardList', title: 'Purchase Management' },
  { icon: 'FileText', title: 'Export Documentation' },
  { icon: 'Landmark', title: 'Customs Coordination' },
  { icon: 'Ship', title: 'International Shipping' },
  { icon: 'Warehouse', title: 'Warehousing' },
  { icon: 'MapPin', title: 'Final Delivery Coordination' },
];

export const STEPS = [
  { title: 'Submit Business Enquiry', text: 'Tell us what you want to buy, sell or ship using the enquiry form.' },
  { title: 'Share Product Requirements', text: 'Provide specifications, quantities, target markets and timelines.' },
  { title: 'Supplier / Buyer Coordination', text: 'We match you with suitable suppliers or buyers and manage communication.' },
  { title: 'Quotation and Confirmation', text: 'You receive clear quotations and confirm the terms that suit you.' },
  { title: 'Documentation and Shipment', text: 'We prepare documents, coordinate inspection and book transport.' },
  { title: 'Delivery and Business Follow-up', text: 'Cargo is delivered, and we follow up to resolve issues and plan next orders.' },
];

export const WAREHOUSING = [
  { icon: 'Warehouse', title: 'Warehouse Coordination', text: 'Space and handling arranged with partner facilities near ports, airports and production hubs.' },
  { icon: 'Boxes', title: 'Inventory Handling', text: 'Receiving, counting, labelling and picking of goods against your orders.' },
  { icon: 'Container', title: 'Cargo Storage', text: 'Secure storage suited to the cargo type, with short and longer term options.' },
  { icon: 'Route', title: 'Distribution Management', text: 'Outbound loads planned and released to match delivery schedules.' },
  { icon: 'MapPin', title: 'Shipment Tracking Coordination', text: 'We collect carrier updates and share shipment status with you.' },
];

export const NETWORK = [
  {
    role: 'buyer',
    icon: 'Building2',
    title: 'International Buyer Network',
    text: 'Importers, distributors and retailers looking for dependable supply across product categories.',
    cta: 'Register as a Buyer',
  },
  {
    role: 'supplier',
    icon: 'Factory',
    title: 'Global Supplier Network',
    text: 'Manufacturers, exporters and traders who want access to new markets and organised buyer enquiries.',
    cta: 'Register as a Supplier',
  },
  {
    role: 'logistics',
    icon: 'Handshake',
    title: 'Business Partnership Opportunities',
    text: 'Freight forwarders, warehouse operators, inspection agencies and brokers who want to work with us.',
    cta: 'Explore Partnership',
  },
];

export const WHY_NEON = [
  { icon: 'Briefcase', title: 'Professional Business Approach', text: 'Clear scopes, written quotations and orderly records on every engagement.' },
  { icon: 'Globe', title: 'Global Trade Connectivity', text: 'Access to suppliers, buyers, carriers and agents across many markets.' },
  { icon: 'ShieldCheck', title: 'Quality-focused Operations', text: 'Inspection and specification checks built into the process, not added afterwards.' },
  { icon: 'MessageSquare', title: 'Transparent Communication', text: 'You hear about changes, costs and delays directly and early.' },
  { icon: 'Users', title: 'Customer-oriented Solutions', text: 'Services are shaped around your product, route and budget, not a fixed package.' },
  { icon: 'Handshake', title: 'Reliable Business Coordination', text: 'One point of contact keeps suppliers, carriers and documents aligned.' },
];

export const PRODUCT_CATEGORIES = [
  'Agricultural Products',
  'Industrial Machinery',
  'Textiles and Garments',
  'Electronics and Electrical Products',
  'Raw Materials',
  'Consumer Goods',
  'Building Materials',
  'Packaging and Printing',
  'Other',
];
