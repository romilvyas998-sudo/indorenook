export type Category = "pg" | "tiffin";

export type Listing = {
  id: number;
  slug: string;
  name: string;
  category: Category;
  locality: string;
  nearby: string;
  price: number;
  priceLabel: string;
  rating: number;
  reviewCount: number;
  gender?: "Girls" | "Boys" | "Co-ed";
  foodType?: "Veg" | "Veg & non-veg";
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  phone: string;
  whatsapp: string;
  address: string;
  verified?: boolean;
  featured?: boolean;
};

const pgImages = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=82",
];
const foodImages = [
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=82",
  "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=1200&q=82",
];

const pgSeeds = [
  ["Narmada Nest PG", "Vijay Nagar", "Near Meghdoot Garden", 7800, "Girls"],
  ["Aarambh Living", "Bhawarkua", "5 min from DAVV", 6500, "Co-ed"],
  ["The Yellow Door Hostel", "Palasia", "Near 56 Dukan", 9200, "Girls"],
  ["Campus Corner PG", "Rau", "Near Medicaps University", 5600, "Boys"],
  ["Saanjh Women's Stay", "Scheme No. 54", "Near Bombay Hospital", 8500, "Girls"],
  ["Urban Roof Residency", "Vijay Nagar", "Behind C21 Mall", 10500, "Co-ed"],
  ["Homebase Boys PG", "Bhawarkua", "Near Holkar Science College", 6200, "Boys"],
  ["Olive House PG", "Saket Nagar", "Near Khajrana Square", 7400, "Girls"],
  ["Mitti Homes", "Sudama Nagar", "Near Annapurna Road", 5900, "Co-ed"],
  ["Bluebell Girls Hostel", "Geeta Bhawan", "Near Palasia Square", 8900, "Girls"],
  ["Study Circle Stay", "Rau", "Near IPS Academy", 5400, "Boys"],
  ["Narmada Nivas", "Bengali Square", "Near Kanadia Road", 6800, "Girls"],
] as const;

const tiffinSeeds = [
  ["Ghar Ka Khana Co.", "Vijay Nagar", "Delivers around Vijay Nagar", 2900, "Veg"],
  ["Maa Rasoi Tiffins", "Bhawarkua", "Campus delivery available", 2400, "Veg"],
  ["Daily Dabba", "Palasia", "Lunch & dinner plans", 3200, "Veg & non-veg"],
  ["Annapurna Meals", "Rau", "Near college belt", 2200, "Veg"],
  ["Swaad Ghar", "Scheme No. 54", "Home-style weekly menu", 2800, "Veg"],
  ["The Lunch Box Indore", "Saket Nagar", "Freshly packed each day", 3000, "Veg & non-veg"],
  ["Bhojan Bae", "Bengali Square", "No onion-garlic option", 2600, "Veg"],
  ["Roti & Stories", "Geeta Bhawan", "Office lunch delivery", 3100, "Veg"],
  ["Nani's Kitchen", "Sudama Nagar", "Simple, seasonal food", 2300, "Veg"],
  ["Everyday Eats", "Vijay Nagar", "Flexible 5-day plans", 3400, "Veg & non-veg"],
  ["Comfort Tiffins", "Khajrana", "Early dinner delivery", 2700, "Veg"],
  ["Aahar Express", "Rau", "Student combo plans", 2100, "Veg"],
] as const;

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const makeGallery = (images: string[], index: number) => [images[index % 3], images[(index + 1) % 3], images[(index + 2) % 3]];

export const listings: Listing[] = [
  ...pgSeeds.map(([name, locality, nearby, price, gender], index) => ({
    id: index + 1,
    slug: slugify(name),
    name,
    category: "pg" as const,
    locality,
    nearby,
    price,
    priceLabel: `₹${price.toLocaleString("en-IN")} / month`,
    rating: Number((4.2 + (index % 6) * 0.1).toFixed(1)),
    reviewCount: 8 + index * 3,
    gender,
    image: pgImages[index % 3],
    gallery: makeGallery(pgImages, index),
    description: `${name} is a comfortable, student-friendly stay in ${locality}. It is a practical choice for anyone looking for a straightforward routine, a well-connected area, and an easy move-in experience.`,
    amenities: ["Wi‑Fi", "Meals available", "Laundry", "Power backup"],
    phone: "+91 90000 00000",
    whatsapp: "919000000000",
    address: `${nearby}, ${locality}, Indore, Madhya Pradesh`,
    verified: index < 4,
    featured: index < 3,
  })),
  ...tiffinSeeds.map(([name, locality, nearby, price, foodType], index) => ({
    id: index + 101,
    slug: slugify(name),
    name,
    category: "tiffin" as const,
    locality,
    nearby,
    price,
    priceLabel: `from ₹${price.toLocaleString("en-IN")} / month`,
    rating: Number((4.1 + (index % 7) * 0.1).toFixed(1)),
    reviewCount: 6 + index * 4,
    foodType,
    image: foodImages[index % 3],
    gallery: makeGallery(foodImages, index),
    description: `${name} prepares dependable everyday meals for the ${locality} area. Their plans are designed for busy students and working professionals who want familiar food without the daily planning.`,
    amenities: ["Monthly plans", "Lunch & dinner", "Delivery available", "Pause anytime"],
    phone: "+91 90000 00000",
    whatsapp: "919000000000",
    address: `${nearby}, ${locality}, Indore, Madhya Pradesh`,
    verified: index < 4,
    featured: index < 3,
  })),
];

export const localities = ["All areas", "Vijay Nagar", "Bhawarkua", "Palasia", "Rau", "Scheme No. 54", "Saket Nagar", "Bengali Square", "Geeta Bhawan", "Sudama Nagar"];

export const getListing = (slug: string) => listings.find((listing) => listing.slug === slug);
