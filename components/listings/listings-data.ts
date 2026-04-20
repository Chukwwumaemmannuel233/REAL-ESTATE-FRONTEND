export type PropertyAgent = {
  slug: string;
  name: string;
  title: string;
  agency: string;
  image: string;
  city: string;
  country: string;
  bio: string;
  specialties: string[];
};

export type PropertyGalleryImage = {
  src: string;
  label: string;
};

export type Property = {
  slug: string;
  reference: string;
  name: string;
  city: string;
  neighborhood: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  summary: string;
  status: string;
  matchScore: string;
  highlights: string[];
  amenities: string[];
  gallery: PropertyGalleryImage[];
  agent: PropertyAgent;
};

const imageLibrary = {
  villa:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDSQToo5z2p4ti5tiQQHwd2PnB1VhIRHz2hMGoWdq9lsgWYxbUQKMV-VM_jpD-_ngfI9EoxdDCPnFYNvnvVQ2wj6dSPK1tDCF7-lqcOYHX9IMT_Ky37Bip0uxnZEi7hGKGIS6ye2VAW4SuslfRaD25vfXp7CAf7Y8qPvYQUt7mVQ0FjxoxiV4deuEpNgb8-vsF07jIaHtqK7vEEqoH7yyh8NUBK_QNiHmz-uVHjL45V5qSaXuLQkM4mr2HtNggzntETCMHt6ol_SSc",
  coastal:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCXqW_e3FlgSm_L46rKQGePCEhKJtZ2AWSKwyp3ORS5yLcXs_wNpa9eBQqilHcwUdmpaRW3DvYQLUl4PN5fEwNnYLrFJChT1T4scCfdG6b6mUidsepiQEfcSVtPoNwhtCnVgeriNYiUSkQ_bmoicdIpUxD_No0R0eIglDVr1WCFnmkSloi0h-amZbAtZBKV_2o5x8MVSOeE4uN2DYosyFBtpYGFHmtMPQ3sVVhvPagR_2uuvTCL4FRifHC7j_j9Xdz69YPAtq9cEfc",
  hills:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAbZGNLS1rIJHc9CDQmcBmcOHziCecoStu0Orm4jVgXO8gOATXngfsZGNqk3FEsJ65--D6_tbVqgdPVN0T0jFYP8n6R9t_-p2HEXMSI9JafKnE_ckL8GYWtyKRPb1nnj9fzl5_W4tFztjzRGB7DbHUb9PQ0dMcsA04hnCJg5tMaZqr0choLi31JCYzYPR4L9lVS85zMHfhDUsRQ2mlLK5UA7yW44EB5j9sDZwXOi4S_UePZrKdroYvumGeVU9U5__UmzQesUUhEN9g",
  marina:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDh_A84sBm22ZqSw6KEmLRRno57Io4RVTTzVaA3HGBKrEi20W_4Bt4bPki267hQ0BuzuIyE55sLkZKbpjG18vDKSCdZ02uW96_M3hc8PbpyYc_k47ffSxCLQHwNGrBmg4IFD_5yzLC5jwu9hRcXPolFslpesTpAzYvIdNHZ3f3N99Wx4NKT7ux8tDyQ2BpJ-am1YC3exrxBgi2wCZiWibWPU__AWOGOYLb7jGUn5k-Swz7vgPqCzpcLzHFW473i2aZot69pIQ69HRU",
  terrace:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD7kXcLGYFtzAfjSisEPd1rxbC4p8HSCdWBlICYdQnm32OLG5YNVc1c8qQi5BqbfDtrmugi5wcLDqn8uPIEftLSW0tt5J09jNq7ZXdY5rvNXn0UqHePEWYViIEB6oS_ynpBo0s7AsYm88aF5kohtFPCDoaFd8nyK24HeSpkoxr4iU1xkwG3n-91wfvwAMxNdtsUpojhav_RdeqZZN5hnfMrTkScs9tX3wI-uP65hG4jGJpeA2q8OqFZv0xpqa2tKLl8447_L_OYAos",
  cliff:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAm7CKOYrWo2_SoWGjRVjJ9KzKTGX_-Md1m1Ds2I4CuepWuylV7MniG4n3ksSeako2BrWepfRzvaG1X0w9ioXEIbkvVxSulve6eS7d4r2K_JnFPGxFm11_obXc3Vbnl4iKtXceE1HX6ymTjGfo8Lc6_PIpD4H_2-IWsILySFa2rPmk2Pmy9iPQ_Kqo1yzkbrHB2uH2IujtkLWSB5OGp08JMB_qlhOOa30gld1kCnwdMxzauM8GLUtTslvjCDbsosr3JfhFyPVPZpdw",
  portraitOne:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCj89bQt7U_5iqS1VHEdq80SDWDpw0ZF4hJ0aS4n4VDgqunFydTFrIbwSBtpRPoOig5NoAy5Eb6JrwmaHfhTanz77bTHURIokzY-w4wYQ6P6DS-t_UbWm-tGIXFwTMzF1cY4_QY9MuPTQabkvW-7DAbula7pSuddKpMT2IE8rNQAqgTaSyxhSUke6AJhECoJlBG0F9AoqUAlnDJs0Azjr0gAoAv4yW93Rf78UPVzTZQp-RBEjgt4ahL6rsBrhMKkebR_X6Tfd7z_dM",
  portraitTwo:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAEi8NagCYTA8RmUCVkz8d8A0MhimUoxjGTShVH-hXOd--jTnQZzzJvi5sbNslOHTit8wu2Lk0I7zUzrpFm1mYg_qSx_JDN81GXyMq0KPsphtZMzUA-_6mIQxkMwfnwP740B3ORki0irDpJ3wtjlDK4WuFSCCbTr27tJ9LbhKfh7OL3YZ4_Ov1stPIfutilL2g0n_HClfhgHZe_YzLpQRP8Ci7HQeYVHZB1CCQJqbZbk7EKRFjg2J3DCnGhyYRc1TbGDgsJTJM5JdY",
};

export const properties: Property[] = [
  {
    slug: "azure-crest-villa",
    reference: "ME-1001",
    name: "Azure Crest Villa",
    city: "Lagos",
    neighborhood: "Ikoyi Waterfront",
    price: "$4.8M",
    beds: 5,
    baths: 6,
    area: "7,100 sqft",
    image: imageLibrary.villa,
    summary:
      "A glass-forward waterfront villa designed for privacy, indoor-outdoor living, and executive entertaining.",
    status: "Verified inventory",
    matchScore: "96%",
    highlights: [
      "Waterfront positioning with private dock access",
      "Double-height living hall and cinema lounge",
      "Prepared for high-security family occupancy",
    ],
    amenities: ["Pool", "Cinema", "Gym", "Dock access"],
    gallery: [
      { src: imageLibrary.villa, label: "Exterior arrival" },
      { src: imageLibrary.coastal, label: "Main lounge" },
      { src: imageLibrary.terrace, label: "Primary suite" },
      { src: imageLibrary.marina, label: "Kitchen and dining" },
      { src: imageLibrary.cliff, label: "Outdoor terrace" },
    ],
    agent: {
      slug: "tami-sterling",
      name: "Tami Sterling",
      title: "Lead buyer advisor",
      agency: "Meridian Lagos Private Desk",
      image: imageLibrary.portraitTwo,
      city: "Lagos",
      country: "Nigeria",
      bio: "Tami guides premium waterfront buyers through private inventory, negotiation, and close support.",
      specialties: ["Waterfront homes", "Family estates", "Private tours"],
    },
  },
  {
    slug: "skyline-reserve",
    reference: "ME-1002",
    name: "Skyline Reserve",
    city: "Miami",
    neighborhood: "Miami Beach",
    price: "$6.2M",
    beds: 4,
    baths: 5,
    area: "5,600 sqft",
    image: imageLibrary.coastal,
    summary:
      "A premium penthouse residence with wide ocean views, private elevator arrival, and hospitality-grade finishes.",
    status: "Private release",
    matchScore: "91%",
    highlights: [
      "Ocean-facing terrace with entertaining kitchen",
      "Private lift lobby and residents' wellness floor",
      "Strong long-term prestige and rental positioning",
    ],
    amenities: ["Ocean view", "Terrace", "Private lift", "Concierge"],
    gallery: [
      { src: imageLibrary.coastal, label: "Ocean-facing exterior" },
      { src: imageLibrary.villa, label: "Reception lounge" },
      { src: imageLibrary.marina, label: "Primary bedroom" },
      { src: imageLibrary.terrace, label: "Bath suite" },
      { src: imageLibrary.cliff, label: "Private terrace" },
    ],
    agent: {
      slug: "julian-sterling",
      name: "Julian Sterling",
      title: "International property advisor",
      agency: "Meridian Coastal Collection",
      image: imageLibrary.portraitOne,
      city: "Miami",
      country: "United States",
      bio: "Julian works with international buyers looking for coastal residences and investment-grade second homes.",
      specialties: ["Oceanfront property", "Investor buyers", "Video walkthroughs"],
    },
  },
  {
    slug: "glassline-manor",
    reference: "ME-1003",
    name: "Glassline Manor",
    city: "Los Angeles",
    neighborhood: "Beverly Hills",
    price: "$9.1M",
    beds: 6,
    baths: 7,
    area: "9,400 sqft",
    image: imageLibrary.hills,
    summary:
      "A sculpted hillside estate with dramatic glazing, gallery-scale interiors, and a discreet family compound layout.",
    status: "By request",
    matchScore: "89%",
    highlights: [
      "Architectural statement with sunset-facing pool",
      "Guest pavilion and secure motor court",
      "Designed for both hosting and long-stay living",
    ],
    amenities: ["Infinity pool", "Guest pavilion", "Wine room", "Security suite"],
    gallery: [
      { src: imageLibrary.hills, label: "Street-facing exterior" },
      { src: imageLibrary.villa, label: "Gallery living room" },
      { src: imageLibrary.coastal, label: "Chef kitchen" },
      { src: imageLibrary.marina, label: "Primary suite" },
      { src: imageLibrary.cliff, label: "Pool terrace" },
    ],
    agent: {
      slug: "amara-cole",
      name: "Amara Cole",
      title: "Luxury estate partner",
      agency: "Meridian West Coast Desk",
      image: imageLibrary.portraitTwo,
      city: "Los Angeles",
      country: "United States",
      bio: "Amara handles trophy estates, family compounds, and quiet off-market introductions for high-value clients.",
      specialties: ["Luxury estates", "Off-market access", "Family compounds"],
    },
  },
  {
    slug: "harbor-frame-residence",
    reference: "ME-1004",
    name: "Harbor Frame Residence",
    city: "Dubai",
    neighborhood: "Dubai Marina",
    price: "$5.4M",
    beds: 4,
    baths: 5,
    area: "4,900 sqft",
    image: imageLibrary.marina,
    summary:
      "A marina-front residence tailored for international buyers seeking a branded address and service-led living.",
    status: "New to market",
    matchScore: "87%",
    highlights: [
      "Branded residence services and skyline terrace",
      "Fast access to marina retail and business zones",
      "Suitable for personal use or prestige investment hold",
    ],
    amenities: ["Marina access", "Spa", "Valet", "Sky lounge"],
    gallery: [
      { src: imageLibrary.marina, label: "Tower exterior" },
      { src: imageLibrary.coastal, label: "Living room" },
      { src: imageLibrary.terrace, label: "Bedroom suite" },
      { src: imageLibrary.villa, label: "Dining and kitchen" },
      { src: imageLibrary.hills, label: "Night skyline terrace" },
    ],
    agent: {
      slug: "khalid-verma",
      name: "Khalid Verma",
      title: "Cross-border buyer manager",
      agency: "Meridian Gulf Advisory",
      image: imageLibrary.portraitOne,
      city: "Dubai",
      country: "United Arab Emirates",
      bio: "Khalid supports cross-border buyers who need branded residences, marina living, and structured advisory.",
      specialties: ["Branded residences", "Global buyers", "Marina property"],
    },
  },
  {
    slug: "north-terrace-house",
    reference: "ME-1005",
    name: "North Terrace House",
    city: "London",
    neighborhood: "Hampstead",
    price: "$7.3M",
    beds: 5,
    baths: 5,
    area: "6,300 sqft",
    image: imageLibrary.terrace,
    summary:
      "A quiet, design-led family house with garden terraces, strong natural light, and refined layered finishes.",
    status: "Verified inventory",
    matchScore: "92%",
    highlights: [
      "Garden-facing family level and private study",
      "Walkable prestige neighborhood with strong schools",
      "Balanced for primary residence or long-hold family asset",
    ],
    amenities: ["Garden", "Study", "Wine wall", "Family lounge"],
    gallery: [
      { src: imageLibrary.terrace, label: "Garden exterior" },
      { src: imageLibrary.villa, label: "Family room" },
      { src: imageLibrary.coastal, label: "Primary bedroom" },
      { src: imageLibrary.marina, label: "Kitchen" },
      { src: imageLibrary.cliff, label: "Private lounge" },
    ],
    agent: {
      slug: "elena-wright",
      name: "Elena Wright",
      title: "Prime residential consultant",
      agency: "Meridian London Advisory",
      image: imageLibrary.portraitTwo,
      city: "London",
      country: "United Kingdom",
      bio: "Elena advises on family-led London acquisitions, school-zone decisions, and long-term wealth holdings.",
      specialties: ["Prime London homes", "School-zone search", "Family planning"],
    },
  },
  {
    slug: "ocean-line-pavilion",
    reference: "ME-1006",
    name: "Ocean Line Pavilion",
    city: "Cape Town",
    neighborhood: "Clifton",
    price: "$5.9M",
    beds: 4,
    baths: 4,
    area: "5,200 sqft",
    image: imageLibrary.cliff,
    summary:
      "A cliffside contemporary retreat with broad ocean exposure and a calm hospitality-style interior palette.",
    status: "Private release",
    matchScore: "90%",
    highlights: [
      "Ocean-level entertaining deck and plunge edge pool",
      "Short-stay luxury appeal with owner privacy",
      "Ideal for seasonal living or dual-use investment",
    ],
    amenities: ["Ocean deck", "Pool", "Guest suite", "Security access"],
    gallery: [
      { src: imageLibrary.cliff, label: "Cliffside exterior" },
      { src: imageLibrary.villa, label: "Parlour and media room" },
      { src: imageLibrary.coastal, label: "Primary suite" },
      { src: imageLibrary.marina, label: "Dining room" },
      { src: imageLibrary.hills, label: "Pool deck" },
    ],
    agent: {
      slug: "nadia-bester",
      name: "Nadia Bester",
      title: "Luxury coastal specialist",
      agency: "Meridian Cape Collection",
      image: imageLibrary.portraitOne,
      city: "Cape Town",
      country: "South Africa",
      bio: "Nadia manages coastal luxury homes with a focus on lifestyle fit, hospitality value, and owner privacy.",
      specialties: ["Coastal homes", "Lifestyle fit", "Hospitality-grade assets"],
    },
  },
];

export const marketProducts = [
  {
    title: "City demand monitor",
    description: "Weekly buyer-intent and pricing confidence across premium neighborhoods.",
  },
  {
    title: "Developer intelligence pack",
    description: "High-end demand notes for projects, launches, and private inventory positioning.",
  },
  {
    title: "Prestige zone brief",
    description: "Micro-market comparison for clients deciding between top-tier districts.",
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export const agents = Array.from(
  new Map(properties.map((property) => [property.agent.slug, property.agent])).values()
);

export function getAgentBySlug(slug: string) {
  return agents.find((agent) => agent.slug === slug);
}

export function getPropertiesByAgentSlug(agentSlug: string) {
  return properties.filter((property) => property.agent.slug === agentSlug);
}
