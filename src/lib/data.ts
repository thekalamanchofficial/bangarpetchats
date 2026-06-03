export const brand = {
  name: "Bangarpet Chats",
  tagline: "White Pani Puri & Karnataka-style chaat",
  shortDescription:
    "Authentic Bangarpet-style street chaat — famous for clear, spicy pani puri and bold masala puri, served fresh across Bengaluru.",
  originTown: "Bangarapet",
  originDistrict: "Kolar, Karnataka",
  distanceFromBengaluru: "~80 km",
  establishedHeritage: "1974",
  priceRange: "₹100–200 for two",
  swiggyUrl: "https://www.swiggy.com/city/bangalore/bangarpet-chats",
  zomatoSearch: "https://www.zomato.com/bangalore/bangarpet-chats-brookefield-bangalore",
  mapsUrl:
    "https://www.google.com/maps/place/Bangarpet+chats/@12.9591236,77.7188408,17z",
};

export const heritage = {
  headline: "From a gold-town junction to Bengaluru's favourite chaat name",
  paragraphs: [
    "Bangarapet (Bangar = gold, pete = town) sits on the route between the historic Kolar gold fields and Bengaluru. What put this small town on Karnataka's food map is chaat — especially pani puri with a twist.",
    "The legend traces to R. Panduranga Setty's family chaat stall in the 1970s. His son Ramesh wanted a signature of his own and, after experimentation, created the famous 'white' pani — actually crystal-clear, intensely spiced water made by grinding cumin, green chillies, ginger, garlic and lemon, steeping and straining until the liquid looks deceptively plain.",
    "That innovation spread across Karnataka. Today you'll find 'Bangarpet Chats' banners on lanes throughout Bengaluru — a beloved vegetarian street-food category with masala puri, nippat masala, and pani puri served quick, tangy, and affordable.",
  ],
  sourceNote:
    "Heritage narrative compiled from public features including WhatsHot Bangalore, News18, and Food Lovers TV coverage of Ramesh Chit Chat, Bangarapet.",
};

export const signatureDishes = [
  {
    name: "White Pani Puri",
    description:
      "The iconic clear pani — spicy, tangy, and served with peas, onion, carrot & coriander.",
    badge: "Signature",
    spice: 4,
  },
  {
    name: "Masala Puri",
    description: "Crushed puri layered with masala, chutneys, veggies & sev — a crowd favourite.",
    badge: "Bestseller",
    spice: 3,
  },
  {
    name: "Nippat Masala",
    description: "Crispy nippat topped with bold masala, onions & fresh coriander.",
    badge: "Popular",
    spice: 3,
  },
  {
    name: "Congress Masala",
    description: "South Indian street-style mix with peanuts, sev & signature spice blend.",
    badge: null,
    spice: 2,
  },
  {
    name: "Floating Pani Puri",
    description: "Puris served in spiced pani — fun, shareable, and intensely flavourful.",
    badge: null,
    spice: 4,
  },
  {
    name: "Dahi Boondi",
    description: "Cool, creamy contrast to the heat — sweet curd, boondi & mild masala.",
    badge: null,
    spice: 1,
  },
  {
    name: "Samosa Masala",
    description: "Crushed samosa chaat with chutneys, onion & sev on top.",
    badge: null,
    spice: 3,
  },
  {
    name: "Bhel Puri / Sev Puri",
    description: "Classic Mumbai-Karnataka crossover plates — light, crunchy, chatpata.",
    badge: null,
    spice: 2,
  },
  {
    name: "Kurkure Bhel",
    description: "Modern crunch twist on bhel — popular with younger crowds.",
    badge: "Trending",
    spice: 2,
  },
  {
    name: "Bun Nippat Masala",
    description: "Hearty bun loaded with nippat masala — filling evening snack.",
    badge: null,
    spice: 3,
  },
];

export const menuCategories = [
  {
    title: "Pani Puri & Puri Plates",
    items: [
      "White Pani Puri",
      "Floating Pani Puri",
      "Masala Puri",
      "Plain Masala",
      "Tikki Puri",
    ],
  },
  {
    title: "Masala & Mix Chaats",
    items: [
      "Nippat Masala",
      "Bun Nippat Masala",
      "Congress Masala",
      "Samosa Masala",
      "Sprite Masala",
    ],
  },
  {
    title: "Bhel & Light Bites",
    items: ["Bhel Puri", "Sev Puri", "Kurkure Bhel", "Dahi Boondi", "Dahi Sev Puri"],
  },
];

export type Location = {
  area: string;
  name?: string;
  address: string;
  hours: string;
  cost: string;
  phone: string | null;
  mapsQuery: string;
  featured: boolean;
  deliveryRating: string | null;
};

export const locations: Location[] = [
  {
    area: "Brookefield",
    address: "4th Main Road, Opposite Thirmala Residency, Brookefield, Bengaluru",
    hours: "Opens ~2:30 PM",
    cost: "₹150 for two",
    phone: "+91 96323 53410",
    mapsQuery: "Bangarpet+Chats+Brookefield+Bengaluru",
    featured: true,
    deliveryRating: "4.0",
  },
  {
    area: "RT Nagar",
    address: "253, BBMP 28A, 5th Main, Vasanthappa Block, RT Nagar, Bengaluru",
    hours: "Opens ~4:30 PM",
    cost: "₹200 for two",
    phone: null,
    mapsQuery: "Bangarpet+Chats+RT+Nagar+Bengaluru",
    featured: false,
    deliveryRating: "4.1",
  },
  {
    area: "Rajajinagar",
    address: "199/B, 10th Main Road, 4th Block, Rajajinagar, Bengaluru",
    hours: "Opens ~2:00 PM",
    cost: "₹150 for two",
    phone: "+91 88675 68800",
    mapsQuery: "Bangarpet+Chats+Rajajinagar+Bengaluru",
    featured: false,
    deliveryRating: null,
  },
  {
    area: "Vidyaranyapura",
    address:
      "HMT Layout, 12th Cross, Vidyaranyapura (near Sree Durga Parameshwari Temple)",
    hours: "Opens ~4:00 PM",
    cost: "Affordable street pricing",
    phone: null,
    mapsQuery: "Bangarpet+Chats+Vidyaranyapura+Bengaluru",
    featured: false,
    deliveryRating: "4.2",
  },
  {
    area: "Jayanagar",
    address: "87/B, 30th Cross, 7th A Main, 4th Block, Jayanagar, Bengaluru",
    hours: "Opens ~5:00 PM",
    cost: "₹110 for two",
    phone: null,
    mapsQuery: "Bangarpet+Chats+Jayanagar+Bengaluru",
    featured: false,
    deliveryRating: null,
  },
  {
    area: "Yelahanka",
    name: "Original Bangarpet Chats",
    address: "76/141, Dwarka Nagar, Bagalur Main Road, Yelahanka, Bengaluru",
    hours: "Delivery focused",
    cost: "₹100 per order",
    phone: "+91 72592 43722",
    mapsQuery: "Original+Bangarpet+Chats+Yelahanka",
    featured: false,
    deliveryRating: "3.7",
  },
];

export const stats = [
  { label: "Zomato listings in Bengaluru", value: "29+" },
  { label: "Heritage since", value: "1974" },
  { label: "Avg. spend for two", value: "₹150" },
  { label: "Cuisine", value: "100% Veg" },
];

export const orderPlatforms = [
  {
    name: "Swiggy",
    description: "Order Bangarpet Chats across Bengaluru",
    href: brand.swiggyUrl,
    cta: "Order on Swiggy",
  },
  {
    name: "Zomato",
    description: "Find your nearest outlet & order online",
    href: brand.zomatoSearch,
    cta: "Find on Zomato",
  },
];

export const franchisePitch = {
  headline: "Grow the Bangarpet chaat legacy",
  points: [
    "Recognizable brand name with decades of cultural recall in Karnataka",
    "Low ticket size, high footfall — ideal for street-front & cloud-kitchen formats",
    "100% vegetarian menu with standardized, fast-prep items",
    "Strong delivery demand on Swiggy & Zomato across Bengaluru",
  ],
  note: "Multiple independent operators use the Bangarpet Chats name. This site can be customized for a master franchise, outlet group, or flagship location.",
};

export const contact = {
  emailPlaceholder: "hello@bangarpetchats.com",
  phonePlaceholder: "+91 XXXXX XXXXX",
  note: "Replace with official chain contact before going live.",
};
