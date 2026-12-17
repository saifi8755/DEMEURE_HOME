/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  DEMEURE — studio configuration & editorial content.             ║
 * ║  Brand, copy, projects, materials, workflow and stats live here. ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

export const BRAND = {
  name: "Demeure",
  /** small-caps wordmark in the nav / preloader */
  mark: "DEMEURE",
  discipline: "Interior Architecture",
  email: "studio@demeure.archi",
  phone: "+39 02 9475 8120",
  city: "Milan · Paris",
  footerNote: "© 2026 Demeure · Interior Architecture Studio",
};

export const NAV = [
  ["Approach", "approach"],
  ["Work", "work"],
  ["Materials", "materials"],
  ["Workflow", "workflow"],
  ["Studio", "studio"],
] as [string, string][];

/**
 * THE HERO FILM — the empty shell fills as you scroll.
 * `stages` label the four movements of the build; the stage word swaps
 * on the HUD as the room composes itself. `beats` mask through over the
 * film at fixed points of the scroll (each `at:[in,out]` is 0–1 progress).
 */
export const HERO = {
  eyebrow: "Demeure · Interior Architecture",
  /** the opening headline — the italic word is accented */
  title: ["An empty room", "is only a", "promise."],
  italic: "promise",
  sub: "Scroll, and watch a bare shell become a home — light, then structure, then the quiet life of things chosen well.",
  cue: "Compose the room",
  /** HUD label that ticks across the four movements of the build */
  stages: ["STRUCTURE", "SURFACES", "FURNITURE", "LIFE"],
  beats: [
    { at: [0.08, 0.28], lines: ["First, the light —", "and the proportion", "to hold it."] },
    { at: [0.34, 0.54], lines: ["Then the bones:", "oak, stone, the", "grain of shadow."] },
    { at: [0.6, 0.78], lines: ["At last, the life —", "the sofa, the books,", "the evening."] },
  ],
  reveal: "A home, composed.",
  revealSub: "Penthouse — 320 m² · composed in a single take",
};

/** THE MANIFESTO — fills word by word as it scrolls through centre. */
export const MANIFESTO = {
  eyebrow: "The idea",
  body: "A room is not a container. It is a mood you can walk into — proportion, light, and the quiet confidence of a few things chosen well. We design the emptiness first, then everything the emptiness deserves.",
};

/** THE APPROACH — four movements, revealed as numbered acts. */
export const APPROACH = {
  eyebrow: "The method",
  title: ["We compose", "in four", "movements."],
  steps: [
    { n: "01", name: "Listen", copy: "Before a single line, we learn how you live — the light you wake to, the friends you host, the way you want a room to make you feel." },
    { n: "02", name: "Draw", copy: "Plans, proportion, flow. We resolve the architecture — walls, ceilings, thresholds — so the space is right before it is beautiful." },
    { n: "03", name: "Material", copy: "Oak, stone, plaster, brass. We choose a palette you can touch, and detail every joint so the surfaces age into the room." },
    { n: "04", name: "Light", copy: "Layered, warm, dimmable to the hour. Light is the last material we lay — the one that turns a finished room into a lived-in one." },
  ],
};

export type ProjectSpec = {
  slug: string;
  img: string;
  name: string;
  place: string;
  year: string;
  area: string;
  tag: string;
  duration: string;
  leadArchitect: string;
  summary: string;
  challenge: string;
  composition: string;
  materialsUsed: string[];
  chapters: { title: string; copy: string }[];
  gallery: { img: string; caption: string }[];
};

const PROJECTS: ProjectSpec[] = [
  {
    slug: "skyline-penthouse",
    img: "https://smartduke.studio/demo/demeure/img/project-1.jpg",
    name: "Skyline Penthouse",
    place: "Milan, IT",
    year: "2026",
    area: "320 m²",
    tag: "Full interior architecture",
    duration: "11 months",
    leadArchitect: "Elena Moretti · Atelier Milan",
    summary:
      "A raw concrete shell above Porta Nuova composed into a calm, double-aspect residence anchored by a monolithic travertine hearth and rift-sawn oak millwork.",
    challenge:
      "The original floorplate suffered from fractured corridors and harsh afternoon glare across its southern glazing. Our first gesture was stripping every non-structural partition back to bare shell.",
    composition:
      "We established a single axial sightline from entry gallery to terrace, softened daylight through limewashed reveals and bronze-tinted glass, and concealed all services behind full-height oak joinery.",
    materialsUsed: ["European Oak", "Travertine", "Brushed Brass", "Smoked Glass"],
    chapters: [
      {
        title: "01 · Spatial Thresholds",
        copy: "Pocketed bronze-glass partitions allow the living salon and study to open into one continuous 14-metre room or close quietly for evening work.",
      },
      {
        title: "02 · Tactile Joinery",
        copy: "Floor-to-ceiling cabinetry in oiled European oak conceals kitchen appliances, acoustic panels, and library storage without a single visible handle.",
      },
      {
        title: "03 · Evening Illumination",
        copy: "2700K indirect coves wash the limewash ceiling while low-glare brass sconces anchor reading corners after dusk.",
      },
    ],
    gallery: [
      { img: "https://smartduke.studio/demo/demeure/img/project-1.jpg", caption: "Main living salon at dusk — warm cove lighting and travertine plinth" },
      { img: "https://smartduke.studio/demo/demeure/img/poster.jpg", caption: "Initial bare-shell light study prior to timber installation" },
      { img: "https://smartduke.studio/demo/demeure/img/project-2.jpg", caption: "Adjacent reading alcove framed in smoked oak" },
    ],
  },
  {
    slug: "the-reading-salon",
    img: "https://smartduke.studio/demo/demeure/img/project-2.jpg",
    name: "The Reading Salon",
    place: "Paris, FR",
    year: "2025",
    area: "180 m²",
    tag: "Haussmannian restoration",
    duration: "9 months",
    leadArchitect: "Henri Delacroix · Atelier Paris",
    summary:
      "A Left Bank apartment reimagined around a private 3,000-volume library, pairing original limestone moldings with quiet contemporary joinery.",
    challenge:
      "Honoring 19th-century ceiling cornices and herringbone parquet while introducing modern acoustic serenity, gallery-grade lighting, and climate stability for rare books.",
    composition:
      "Rather than competing with the Haussmann shell, new interventions sit slightly recessed from historic walls in brushed brass, Belgian linen, and book-matched Calacatta marble.",
    materialsUsed: ["Calacatta Marble", "Belgian Linen", "Brushed Brass", "European Oak"],
    chapters: [
      {
        title: "01 · The Library Spine",
        copy: "Full-height shelving spans the central reception room, creating acoustic warmth and rhythm across three tall French windows.",
      },
      {
        title: "02 · Stone & Linen",
        copy: "Honed Calacatta surrounds a restored marble mantel while unbleached Belgian linen drapery filters morning Seine light.",
      },
      {
        title: "03 · Intimate Scale",
        copy: "Custom low-slung seating upholstered in bouclé and saddle leather gathers conversation around a low brass tea table.",
      },
    ],
    gallery: [
      { img: "https://smartduke.studio/demo/demeure/img/project-2.jpg", caption: "Central salon and custom timber library elevation" },
      { img: "https://smartduke.studio/demo/demeure/img/project-4.jpg", caption: "Evening light study across the dining threshold" },
      { img: "https://smartduke.studio/demo/demeure/img/project-1.jpg", caption: "Quiet conversation seating calibrated for late afternoon sun" },
    ],
  },
  {
    slug: "garden-apartment",
    img: "https://smartduke.studio/demo/demeure/img/project-3.jpg",
    name: "Garden Apartment",
    place: "Como, IT",
    year: "2025",
    area: "210 m²",
    tag: "Interior & courtyard architecture",
    duration: "10 months",
    leadArchitect: "Elena Moretti · Atelier Milan",
    summary:
      "A ground-floor lakeside residence where honed Roman travertine continues seamlessly from indoor dining gallery onto a shaded olive courtyard.",
    challenge:
      "Elevating a low-ceilinged ground floor that previously felt detached from its private garden and shaded by surrounding stone walls.",
    composition:
      "We lowered the floor slab by 12 cm to gain vertical proportion, introduced pale limewash walls that bounce garden greens inward, and unified interior and terrace paving.",
    materialsUsed: ["Travertine", "Belgian Linen", "European Oak"],
    chapters: [
      {
        title: "01 · Inside-Out Continuity",
        copy: "Large-format honed travertine slabs run uninterrupted across slim steel threshold tracks into the courtyard.",
      },
      {
        title: "02 · Mineral Plaster",
        copy: "Hand-troweled limewash softens reflections from the lake and shifts subtly from cool alabaster at noon to warm sand at sunset.",
      },
      {
        title: "03 · Quiet Utility",
        copy: "A monolithic stone kitchen island acts as both prep bench and communal dining anchor.",
      },
    ],
    gallery: [
      { img: "https://smartduke.studio/demo/demeure/img/project-3.jpg", caption: "Garden-facing lounge with honed stone and soft linen upholstery" },
      { img: "https://smartduke.studio/demo/demeure/img/project-1.jpg", caption: "Evening dining composition looking toward the loggia" },
      { img: "https://smartduke.studio/demo/demeure/img/project-2.jpg", caption: "Private study recessed behind oak pocket doors" },
    ],
  },
  {
    slug: "dusk-residence",
    img: "https://smartduke.studio/demo/demeure/img/project-4.jpg",
    name: "Dusk Residence",
    place: "Geneva, CH",
    year: "2024",
    area: "260 m²",
    tag: "Private residence & lighting",
    duration: "12 months",
    leadArchitect: "Henri Delacroix · Atelier Paris",
    summary:
      "A lakeside home sculpted around chiaroscuro — smoked bronze glass, darkened oak, and unlacquered brass that glow warmly through alpine winters.",
    challenge:
      "Designing a spacious residence that feels enveloping and intimate during long winter evenings without becoming visually heavy during summer mornings.",
    composition:
      "Warm espresso-toned millwork pairs with pale limestone floors and a four-scene architectural lighting system tuned to circadian color temperatures.",
    materialsUsed: ["Smoked Glass", "Brushed Brass", "European Oak", "Calacatta Marble"],
    chapters: [
      {
        title: "01 · Chiaroscuro Palette",
        copy: "Deep timber volumes frame luminous stone surfaces, letting daylight graze textured plaster rather than flooding every corner.",
      },
      {
        title: "02 · Bronze Reflections",
        copy: "Smoked bronze glass vitrines reflect candlelight in the evening while subtly separating the dining hall from the wine cellar.",
      },
      {
        title: "03 · Living Brass",
        copy: "Unlacquered brass hardware and lighting stems were left raw to record the touch of daily life over decades.",
      },
    ],
    gallery: [
      { img: "https://smartduke.studio/demo/demeure/img/project-4.jpg", caption: "Primary suite and evening chiaroscuro study" },
      { img: "https://smartduke.studio/demo/demeure/img/project-3.jpg", caption: "Morning limestone gallery facing the lakeside lawn" },
      { img: "https://smartduke.studio/demo/demeure/img/project-1.jpg", caption: "Main hearth and layered evening light" },
    ],
  },
];

/**
 * THE WORK — a lead project plus a grid.
 */
export const WORK = {
  eyebrow: "Selected work",
  title: ["Rooms we've", "brought to life."],
  lead: PROJECTS[0],
  grid: PROJECTS.slice(1),
  all: PROJECTS,
};

export type MaterialItem = {
  slug: string;
  name: string;
  note: string;
  img: string;
  tone: string;
  origin: string;
  finish: string;
  application: string;
  patina: string;
};

/**
 * THE MATERIALS — the palette. `img` optional (empty = tonal swatch).
 * Pinned horizontal strip; walk the palette as you scroll.
 */
export const MATERIALS: {
  eyebrow: string;
  title: string[];
  items: MaterialItem[];
} = {
  eyebrow: "The palette",
  title: ["A house you", "can touch."],
  items: [
    {
      slug: "european-oak",
      name: "European Oak",
      note: "Rift-sawn · oiled",
      img: "/img/materials/european-oak.jpg",
      tone: "#a67c4f",
      origin: "Burgundy & Slavonia, sustainably managed forests",
      finish: "Rift-sawn straight grain, hand-rubbed matte hardwax oil",
      application: "Full-height architectural joinery, library walls, plank flooring",
      patina: "Deepens into a warm honeyed amber under natural sunlight",
    },
    {
      slug: "calacatta-marble",
      name: "Calacatta Marble",
      note: "Book-matched",
      img: "/img/materials/calacatta-marble.jpg",
      tone: "#e7e2d8",
      origin: "Carrara quarries, Tuscany",
      finish: "Velvet honed — matte to the touch with soft mineral veining",
      application: "Kitchen monoliths, hearth surrounds, sculptural washbasins",
      patina: "Develops a gentle lived-in luster while resisting harsh glare",
    },
    {
      slug: "travertine",
      name: "Travertine",
      note: "Roman · honed",
      img: "/img/materials/travertine.jpg",
      tone: "#cdbfa6",
      origin: "Tivoli, Lazio",
      finish: "Unfilled open-pore or resin-honed vein cut",
      application: "Continuous gallery floors, indoor-outdoor courtyard plinths",
      patina: "Softens underfoot and harmonizes effortlessly with limewash walls",
    },
    {
      slug: "brushed-brass",
      name: "Brushed Brass",
      note: "Unlacquered",
      img: "/img/materials/brushed-brass.jpg",
      tone: "#b08d57",
      origin: "Foundry cast & precision-milled in Lombardy",
      finish: "Fine directional satin brush, zero synthetic lacquer",
      application: "Door levers, shadow-gap trims, bespoke lighting armatures",
      patina: "Naturally oxidizes to rich antique bronze wherever hands touch",
    },
    {
      slug: "belgian-linen",
      name: "Belgian Linen",
      note: "Natural weave",
      img: "/img/materials/belgian-linen.jpg",
      tone: "#c9c0ae",
      origin: "Flanders flax mills",
      finish: "Heavyweight stonewashed plain & bouclé weaves",
      application: "Full-drop acoustic drapery, tailored lounge upholstery",
      patina: "Relaxes gracefully over time, softening architectural acoustics",
    },
    {
      slug: "smoked-glass",
      name: "Smoked Glass",
      note: "Bronze tint",
      img: "/img/materials/smoked-glass.jpg",
      tone: "#5b5147",
      origin: "Low-iron float glass tinted with mineral bronze",
      finish: "Acid-etched or mirror-clear tempered glazing",
      application: "Acoustic sliding thresholds, illuminated vitrines, cellar doors",
      patina: "Timeless clarity that reflects warm evening light like water",
    },
  ],
};

/**
 * THE WORKFLOW — complete A-to-Z client & studio journey from first brief to handover.
 */
export const WORKFLOW = {
  eyebrow: "The complete workflow",
  title: ["From bare shell", "to lived-in home."],
  subtitle:
    "Every Demeure commission follows a transparent six-stage architectural choreography — engineered so nothing is left to improvisation on site.",
  stages: [
    {
      step: "01",
      code: "BRIEF",
      name: "Discovery & Feasibility",
      duration: "Weeks 1 – 2",
      summary:
        "We visit the shell (or review architectural drawings), study natural light paths across the day, and map your routines, hosting rhythms, and investment envelope.",
      deliverables: ["Measured site survey & light study", "Spatial feasibility memorandum", "Preliminary budget & schedule roadmap"],
      milestone: "Signed Brief & Scope Charter",
    },
    {
      step: "02",
      code: "CONCEPT",
      name: "Spatial Architecture & Proportions",
      duration: "Weeks 3 – 6",
      summary:
        "Before choosing a single object, we resolve circulation, ceiling heights, sightlines, and acoustic zoning so the bare architecture holds tension and calm.",
      deliverables: ["1:50 demolition & partition plans", "Axial perspective elevations", "Circulation & daylighting diagrams"],
      milestone: "Spatial Concept Sign-off",
    },
    {
      step: "03",
      code: "PALETTE",
      name: "Material Curation & Millwork",
      duration: "Weeks 7 – 11",
      summary:
        "We assemble a physical sample box — oak boards, honed stone slabs, unlacquered brass hardware, and textiles — alongside bespoke joinery drawings for every wall.",
      deliverables: ["Physical Material Dossier box", "1:20 custom millwork & stone details", "Sanitary, kitchen & hardware schedules"],
      milestone: "Material & Joinery Approval",
    },
    {
      step: "04",
      code: "LIGHT & MEP",
      name: "Lighting Choreography & Technicals",
      duration: "Weeks 12 – 15",
      summary:
        "Concealed linear washes, dim-to-warm fixtures, acoustic treatments, and climate grilles are integrated invisibly into plaster and timber reveals.",
      deliverables: ["Multi-scene lighting & dimming layout", "Reflected ceiling & MEP coordination", "Contractor tender dossier"],
      milestone: "Tender Package & Contractor Award",
    },
    {
      step: "05",
      code: "BUILD",
      name: "Craft Supervision & Site Direction",
      duration: "Months 4 – 9",
      summary:
        "Our Milan and Paris architects oversee stone selection at the quarry, joinery dry-fits in the workshop, and weekly site walks to protect every millimetre.",
      deliverables: ["Quarry slab tagging & workshop sign-offs", "Weekly site inspection reports", "Artisanal limewash & plaster mockups"],
      milestone: "Practical Architectural Completion",
    },
    {
      step: "06",
      code: "COMPOSE",
      name: "Furnishing, Styling & Handover",
      duration: "Final 3 Weeks",
      summary:
        "Furniture, commissioned rugs, books, and art arrive in one curated installation. We calibrate every lighting scene at dusk before handing over the keys.",
      deliverables: ["White-glove furniture & art placement", "Dusk lighting scene calibration", "Home Care & Material Maintenance Manual"],
      milestone: "Key Handover & First Evening",
    },
  ],
};

/** THE NUMBERS — count up as they enter. */
export const STATS = {
  eyebrow: "The studio",
  items: [
    { value: 24, suffix: "", label: "Residences composed" },
    { value: 12, suffix: "", label: "Years in practice" },
    { value: 41, suffix: "k m²", label: "Space brought to life" },
    { value: 9, suffix: "", label: "Design awards" },
  ],
  ateliers: [
    {
      city: "Milan",
      address: "Via Solferino 18, 20121 Milano",
      focus: "Architectural direction, stone & bespoke joinery",
      hours: "By private appointment · Mon – Fri",
    },
    {
      city: "Paris",
      address: "42 Rue de l'Université, 75007 Paris",
      focus: "Heritage restorations, lighting & object curation",
      hours: "By private appointment · Mon – Fri",
    },
  ],
};

/**
 * THE CLOSE — a final furnished frame behind the invitation.
 * `img` is a still that parallaxes + slowly drifts as you scroll past.
 */
export const CLOSE = {
  eyebrow: "Begin",
  title: ["Let's compose", "yours."],
  copy: "Tell us how you want to live. We'll design the rooms that make it feel inevitable.",
  cta: "Start a project",
  contact: "studio@demeure.archi",
  img: "https://smartduke.studio/demo/demeure/img/project-1.jpg", // the finished, warm-lit room
};
