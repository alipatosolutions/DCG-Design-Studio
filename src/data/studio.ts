export interface ProjectStory {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
  summaryOne: string;
  summaryTwo: string;
  scope: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  image: string;
  description: string;
  deliverables: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  year: string;
  category: 'Residential' | 'Condominiums' | 'Kitchens & Millwork' | 'Commercial & Concepts';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  story: string;
  scope: string;
}

export interface BlueprintCaseItem {
  id: string;
  title: string;
  location: string;
  year: string;
  sheetImage: string;
  perspectiveImage: string;
  sheetLabel: string;
  perspectiveLabel: string;
  quote: string;
  summary: string;
}

export interface StudioPillar {
  quote: string;
  author: string;
  project: string;
}

export const studioInfo = {
  name: 'DCG',
  subname: 'DESIGN STUDIO',
  fullName: 'DCG Design Studio',
  principal: 'IDr. Danes C. Ganancial, PIID',
  principalShort: 'IDr. Danes C. Ganancial, PIID',
  principalRole: 'Founder, Principal Interior Designer & CEO · Licensed under RA 10350',
  coDesigners: 'IDr. Nicole Carlos Barredo, PIID · IDr. Trizha Mae Vista-Ferrer, PIID',
  tagline: 'Interior Design Services & Consultancy · Iloilo · Bacolod · Cebu · Manila',
  motto: 'Hospitality-at-Home · Neuro-Aesthetics · RA 10350 Certified',
  address: 'Blk. 4 Lot 3–4 Banaba Road, St. Niño Subd., Cagbang, Oton, Iloilo 5020',
  shortLocation: 'Oton, Iloilo · Philippines',
  serviceAreas: 'Iloilo City · Oton · Bacolod City · Cebu City · Metro Manila',
  mobile: '+63 939 162 0811',
  mobileHref: 'tel:+639391620811',
  secondaryPhones: 'Globe 0917 301 2553 · Smart 0920 626 8866',
  whatsappHref: 'https://wa.me/639391620811',
  email: 'idrdanes11@gmail.com',
  facebookUrl: 'https://www.facebook.com/dcgdesignstudio/',
  messengerUrl: 'https://www.facebook.com/messages/t/dcgdesignstudio/',
  facebookHandle: '@dcgdesignstudio',
  hours: 'Monday – Saturday · 9:00 AM to 5:00 PM PHT (Closed Sundays)',
  affiliation: 'Philippine Institute of Interior Designers (PIID) – Panay Chapter',
};

export const featuredStories: ProjectStory[] = [
  {
    id: 'palladium-urban-living',
    title: 'The Palladium — Bespoke Urban Living',
    location: 'The Palladium Condominium, Iloilo City',
    year: '2025',
    category: 'Completed Luxury Condominium Photography',
    image: '/images/dcg/palladium-living-3.jpg',
    summaryOne:
      'Designed as an executive city residence and luxury rental, this completed Palladium condominium fuses Art Deco poise with crisp contemporary restraint in a palette of warm taupe, matte obsidian, and brushed brass.',
    summaryTwo:
      'Full-height mirrored panelling amplifies natural daylight across the open living and dining lounge, anchored by a sculptural circular chandelier, walnut dining suite, and stealth black chef’s kitchen.',
    scope: [
      'Full Condominium Interior Design',
      'Custom Fluted & Mirrored Wall Panelling',
      'Bespoke Kitchen & Ceiling Cove Lighting',
      'Turnkey Furniture & Styling',
    ],
  },
  {
    id: 'anchored-horizon-master',
    title: 'The Anchored Horizon — Nocturnal Sanctuary',
    location: '159 sq.m. Two-Storey Residence, Iloilo',
    year: '2026',
    category: 'Neuro-Aesthetic Residential Transformation',
    image: '/images/dcg/horizon-master.jpg',
    summaryOne:
      'Part of an eight-area, 159 sq.m. residential transformation guided by neuro-aesthetics, the 24 sq.m. Master’s Suite translates five-star hospitality into a calm, restorative evening retreat.',
    summaryTwo:
      'A sculpted upholstered ceiling canopy, chevron-tufted headboard wall, marble-topped floating console, and dedicated writing desk balance visual stillness with tactile warmth. Co-designed with IDr. Nicole Carlos Barredo & IDr. Trizha Mae Vista-Ferrer.',
    scope: [
      'Neuro-Aesthetic Spatial Concept',
      'Sculpted Ceiling & Indirect Cove Lighting',
      'Custom Headboard & Floating Marble Millwork',
      'Walk-in Couture Capsule & Collectibles Showcase',
    ],
  },
  {
    id: 'southprimes-flats',
    title: 'The Southprimes Flats — Minimalist Magic',
    location: 'Q. Abeto St., Mandurriao, Iloilo City',
    year: '2026',
    category: '19 sq.m. Micro-Living Condominium Renovation',
    image: '/images/dcg/southprimes-studio.jpg',
    summaryOne:
      'Proving that refined architecture transcends square footage, this 19 sq.m. studio unit layers Japandi minimalism with Filipino craftsmanship through warm oak laminates, fluted panels, and solihiya woven cane cabinetry.',
    summaryTwo:
      'A semi-private glass-grid partition delineates the sleeping alcove from the lounge and breakfast bar without blocking daylight, completed with a floating vanity desk and tailored storage. Led with IDr. Nicole Carlos Barredo (NB Studios).',
    scope: [
      'Micro-Living Space Optimization (19 sq.m.)',
      'Solihiya Cane & Warm Oak Custom Millwork',
      'Semi-Private Glass Grid Partition',
      'Compact Kitchenette & Breakfast Bar',
    ],
  },
  {
    id: 'bedia-dental-clinic',
    title: 'Bedia Dental Clinic',
    location: 'Citadines Amigo, Iznart St., Iloilo City Proper',
    year: '2026',
    category: '46.06 sq.m. Commercial Healthcare Sanctuary',
    image: '/images/dcg/bedia-clinic-reception-clean.jpg',
    summaryOne:
      'Conceived for Dr. Jennifer Bedia as a calm, biophilic dental clinic, this 46.06 sq.m. healthcare interior replaces clinical sterility with frosted reeded-glass arched doors, vertical fluted cladding, and sage green lounge seating.',
    summaryTwo:
      'Prepared by IDr. Trizha Mae Vista-Ferrer (Vista Interiors) and certified under RA 10350 by IDr. Danes C. Ganancial, the space integrates seamless reception millwork, soothing natural stone tones, and code-compliant treatment bays.',
    scope: [
      'RA 10350 Certified Working Drawings',
      'Biophilic Patient Lounge & Fluted Reception',
      'Frosted Reeded Glass Arched Partitions',
      'Healthcare Material & Tile Specification',
    ],
  },
];

export const coreServices: ServiceItem[] = [
  {
    number: '01',
    title: 'Interior Design & Consultancy',
    image: '/images/dcg/horizon-living.jpg',
    description:
      'Schematic design and neuro-aesthetic spatial consultancy that align floor layouts, mood boards, and lifestyle flow for residences, condos, and clinics.',
    deliverables: [
      'Space Planning & Furniture Layouts',
      'Neuro-Aesthetic Concept & Mood Boards',
      'Initial 3D Spatial Proposals',
      'Material & Color Palette Direction',
    ],
  },
  {
    number: '02',
    title: 'Technical Plans & RA 10350 Seal',
    image: '/images/dcg/residence-living-clean.jpg',
    description:
      'Complete design development and PIID Document #6 compliant working drawings — signed and sealed under Republic Act No. 10350 for safety and code legitimacy.',
    deliverables: [
      'Signed & Sealed Construction Drawings',
      'Wall Elevations, Sections & Lighting Plans',
      'Material & Finishing Swatch Boards',
      'Photorealistic 3D Interior Perspectives',
    ],
  },
  {
    number: '03',
    title: 'Modular Kitchens & Closets',
    image: '/images/dcg/sanctuary-closet.jpg',
    description:
      'Bespoke culinary kitchens, walk-in closets, and architectural cabinetry crafted with precision joinery, quartz stone worktops, and integrated LED lighting.',
    deliverables: [
      'Custom Modular Kitchens & Waterfall Islands',
      'Illuminated Walk-In Closets & Wardrobes',
      'Cabinetry Detail & Hardware Schedules',
      'Supplier Coordination (incl. Oppolia Iloilo)',
    ],
  },
  {
    number: '04',
    title: 'Design & Build Coordination',
    image: '/images/dcg/palladium-bedroom-portrait.jpg',
    description:
      'End-to-end design contracting and site supervision across Iloilo, Bacolod, Cebu, and Manila — translating technical blueprints into hospitality-grade reality.',
    deliverables: [
      'Contractor & Trade Coordination',
      'Custom Moulding, Stone & Fluted Works',
      'Lighting, Drapery & Fixture Installation',
      'Final Styling & Turnkey Handover',
    ],
  },
];

export const portfolioProjects: PortfolioItem[] = [
  {
    id: 'palladium-lounge',
    title: 'The Palladium — Mirrored Living Lounge',
    location: 'The Palladium Condominium, Iloilo City',
    year: '2025',
    category: 'Condominiums',
    image: '/images/dcg/palladium-living-2.jpg',
    aspect: 'landscape',
    story:
      'Completed condominium photography showcasing floor-to-ceiling beveled mirror cladding, tailored warm-taupe leather seating, fluted matte-black coffee table, and dramatic chocolate velvet drapery framing Iloilo skyline views.',
    scope: 'Full Condo Fit-Out, Mirrored Wall System, Custom Furnishings, Lighting Design',
  },
  {
    id: 'palladium-art-deco-suite',
    title: 'The Palladium — Regal Art Deco Suite',
    location: 'The Palladium Condominium, Iloilo City',
    year: '2025',
    category: 'Condominiums',
    image: '/images/dcg/palladium-bedroom-portrait.jpg',
    aspect: 'portrait',
    story:
      'The Pièce de Résistance of The Palladium residence: matte black architectural walls trimmed in hand-painted gold classic mouldings, sculptural ribbed-glass brass sconces, black velvet winged headboard, and saffron silk-sheen drapery.',
    scope: 'Master Suite Architecture, Gold-Trimmed Wall Mouldings, Ambient Lighting, Soft Furnishings',
  },
  {
    id: 'southprimes-studio-portfolio',
    title: 'The Southprimes Flats — 19 sq.m. Studio',
    location: 'Mandurriao, Iloilo City',
    year: '2026',
    category: 'Condominiums',
    image: '/images/dcg/southprimes-studio.jpg',
    aspect: 'landscape',
    story:
      'A serene 19 sq.m. condo studio harmonizing Japandi calm and Filipino solihiya weave — integrating a full lounge, breakfast bar, floating vanity desk, and glass-partitioned sleeping sanctuary. Led with IDr. Nicole Carlos Barredo (NB Studios).',
    scope: 'Micro-Living Renovation, Solihiya Millwork, Glass Grid Partition, Space Planning',
  },
  {
    id: 'anchored-horizon-sanctuary',
    title: 'The Anchored Horizon — Master Suite',
    location: '159 sq.m. Two-Storey Residence, Iloilo',
    year: '2026',
    category: 'Residential',
    image: '/images/dcg/horizon-master.jpg',
    aspect: 'landscape',
    story:
      'A 24 sq.m. "Nocturnal Sanctuary" inspired by five-star hospitality, pairing dark walnut and warm tan tones with a sculpted upholstered ceiling, chevron headboard wall, floating marble media console, and warm indirect cove lighting.',
    scope: 'Master Bedroom Design, Sculpted Ceiling Detail, Custom Millwork, 3D Visualization',
  },
  {
    id: 'lapaz-heritage-dining',
    title: 'La Paz Residence — Heritage Dining',
    location: 'Brgy. Gustillo St., La Paz, Iloilo City',
    year: '2026',
    category: 'Residential',
    image: '/images/dcg/residence-dining-clean.jpg',
    aspect: 'landscape',
    story:
      'Part of a 12-area, 200 sq.m. two-storey residence blending Modern French wainscoting and geometric mirror framing with Filipino heritage solihiya cane dining chairs, warm herringbone wood floors, and an infinity ribbon chandelier.',
    scope: 'Residential Interior Architecture, RA 10350 Working Drawings, Custom Dining Curation',
  },
  {
    id: 'japandi-family-hall',
    title: 'Multi-Generational Japandi Family Hall',
    location: '200 sq.m. Two-Storey Residence, Iloilo',
    year: '2025',
    category: 'Residential',
    image: '/images/dcg/japandi-family-hall.jpg',
    aspect: 'landscape',
    story:
      'Designed for an overseas couple returning home to host family across generations — uniting a sunlit built-in window reading banquette, slatted timber ceilings, textured travertine media cladding, and recessed display cabinetry.',
    scope: 'Second-Floor Concept Design, Built-In Reading Bay, Timber Slats, Lighting Plan',
  },
  {
    id: 'japandi-accessible-retreat',
    title: 'Japandi Accessible Master Retreat',
    location: 'Residential Retirement Suite, Iloilo',
    year: '2025',
    category: 'Residential',
    image: '/images/dcg/japandi-accessible-bed.jpg',
    aspect: 'landscape',
    story:
      'Thoughtfully crafted for a retired educator with universal aging-in-place principles: seamless non-slip flooring, softened furniture profiles, low-profile platform bed, vertical fluted oak walls, circular ambient mirror, and handleless storage.',
    scope: 'Universal & Elderly-Friendly Design, Custom Fluted Panelling, Lighting & Smart Controls',
  },
  {
    id: 'anchored-horizon-kitchen',
    title: 'The Anchored Horizon — Culinary Alchemy',
    location: '159 sq.m. Two-Storey Residence, Iloilo',
    year: '2026',
    category: 'Kitchens & Millwork',
    image: '/images/dcg/horizon-kitchen.jpg',
    aspect: 'landscape',
    story:
      'A bold 15 sq.m. high-contrast culinary hub pairing stealth matte-black fluted cabinetry and a glowing fluted island with dramatic Nero Calacatta quartz surfaces and a cloud-like sculptural chandelier hovering above the dining suite.',
    scope: 'Kitchen Architecture, Fluted Black Millwork, Calacatta Quartz Surfaces, LED Toe-Kick Lighting',
  },
  {
    id: 'scandi-modular-kitchen',
    title: 'Scandinavian Modular Kitchen',
    location: 'Residential Kitchen Renovation, Iloilo',
    year: '2025',
    category: 'Kitchens & Millwork',
    image: '/images/dcg/scandi-kitchen.jpg',
    aspect: 'landscape',
    story:
      'Co-designed with IDr. Nicole Carlos Barredo, this warm Scandinavian kitchen pairs medium-oak handleless modular cabinetry with Royal Calacatta marble-veined range hood cladding, herringbone wood-look ceramic flooring, and pendant lighting.',
    scope: 'Modular Kitchen Layout, Calacatta Backsplash & Range Hood, Ceiling & Pendant Design',
  },
  {
    id: 'sanctuary-of-style-closet',
    title: 'The Sanctuary of Style — Walk-In Closet',
    location: 'Bespoke Residential Millwork, Iloilo',
    year: '2026',
    category: 'Kitchens & Millwork',
    image: '/images/dcg/sanctuary-closet.jpg',
    aspect: 'landscape',
    story:
      'A bespoke boutique dressing sanctuary in warm natural oak and walnut laminates, featuring recessed vertical shelf illumination, matte black hanging hardware, dedicated footwear galleries, and velvet-lined jewelry drawers.',
    scope: 'Custom Walk-In Closet Systems, Integrated Warm LED Lighting, Millwork Detailing',
  },
  {
    id: 'bedia-clinic-portfolio',
    title: 'Bedia Dental Clinic — Patient Sanctuary',
    location: 'Citadines Amigo, Iznart St., Iloilo City',
    year: '2026',
    category: 'Commercial & Concepts',
    image: '/images/dcg/bedia-clinic-bay-clean.jpg',
    aspect: 'landscape',
    story:
      'A tranquil 46.06 sq.m. healthcare clinic transforming patient wait times with sage velvet seating, vertical fluted reception counters, warm walnut upper cabinetry, arched reeded glass doors, and a sculptural classic mirror.',
    scope: 'Commercial Healthcare Design, RA 10350 Certified Plans, Fluted Millwork, Material Specification',
  },
  {
    id: 'florence-knoll-tribute',
    title: 'Pillars of Presence — Florence Knoll Tribute',
    location: 'DCG Conceptual Architecture Series',
    year: '2026',
    category: 'Commercial & Concepts',
    image: '/images/dcg/knoll-living.jpg',
    aspect: 'landscape',
    story:
      'Part of DCG Design Studio’s "Pillars of Presence" series celebrating iconic design pioneers — channeling Florence Knoll’s modernist Total Design ethos through disciplined proportions, walnut bookcases, marble cladding, and mid-century silhouettes.',
    scope: 'Conceptual Interior Architecture, Modernist Furniture Curation, Spatial Visualization',
  },
];

export const blueprintCases: BlueprintCaseItem[] = [
  {
    id: 'lapaz-residence-sheet',
    title: '200 sq.m. Two-Storey Residence',
    location: 'La Paz, Iloilo City',
    year: '2026',
    sheetImage: '/images/dcg/residence-living-sheet.jpg',
    perspectiveImage: '/images/dcg/residence-living-clean.jpg',
    sheetLabel: 'RA 10350 TECHNICAL SHEET',
    perspectiveLabel: 'INTERIOR PERSPECTIVE',
    quote: '“Beyond aesthetics, a licensed seal under Republic Act 10350 is your signature of trust, code compliance, and lasting craftsmanship.”',
    summary:
      'Ground Floor Living Area sheet prepared by IDr. Trizha Mae Vista-Ferrer and certified by IDr. Danes C. Ganancial — uniting wall mouldings, oak cabinetry, fluted glass partitions, and full material swatches on a single build-ready plate.',
  },
  {
    id: 'bedia-clinic-sheet',
    title: 'Bedia Dental Clinic (46.06 sq.m.)',
    location: 'Citadines Amigo, Iloilo City Proper',
    year: '2026',
    sheetImage: '/images/dcg/bedia-clinic-reception.jpg',
    perspectiveImage: '/images/dcg/bedia-clinic-bay-clean.jpg',
    sheetLabel: 'CERTIFIED SHEET ID-14',
    perspectiveLabel: 'BIOPHILIC LOUNGE VIEW',
    quote: '“Calm clinical environments begin with precise space planning, honest materials, and light-filtering architectural details.”',
    summary:
      'Working drawing and material callout sheet for Dr. Jennifer Bedia’s clinic — specifying fluted cladding, textured wall tiles, dark walnut trim, and glossy flooring for seamless contractor execution.',
  },
  {
    id: 'anchored-horizon-board',
    title: 'The Anchored Horizon (159 sq.m.)',
    location: 'Two-Storey Residence, Iloilo',
    year: '2026',
    sheetImage: '/images/dcg/horizon-proposal-board.jpg',
    perspectiveImage: '/images/dcg/horizon-staircase.jpg',
    sheetLabel: '3D PROPOSAL BOARD',
    perspectiveLabel: 'LUMINESCENT ASCENT VIEW',
    quote: '“High-contrast minimalism shaped by neuro-aesthetics — where light, shadow, and proportion quiet the mind.”',
    summary:
      'From dual-angle living room 3D proposal boards to the motion-lit Luminescent Ascent staircase and open-plan Culinary Alchemy island, every square meter is resolved before site work begins.',
  },
];

export const studioPillars: StudioPillar[] = [
  {
    quote:
      'Beyond aesthetics, every signed and sealed sheet under Republic Act No. 10350 is a commitment to structural safety, code compliance, and professional legitimacy.',
    author: 'IDr. Danes C. Ganancial, PIID',
    project: 'Founder, Principal Interior Designer & CEO',
  },
  {
    quote:
      'We pair a decade of residential and commercial design practice with neuro-aesthetics — crafting calm, hospitality-at-home interiors tailored to how you truly live.',
    author: 'DCG Design Studio',
    project: 'Iloilo · Bacolod · Cebu · Manila',
  },
  {
    quote:
      'From schematic space planning and 3D visualization to modular cabinetry and site coordination, our licensed collective brings every blueprint cleanly to life.',
    author: 'IDr. Nicole C. Barredo & IDr. Trizha Mae Vista-Ferrer',
    project: 'Collaborating PIID Interior Designers',
  },
];
