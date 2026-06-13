// All on-page copy is original to Pelham. Source imagery is placeholder-only.

export const BRAND = {
  name: "Pelham",
  founded: 1851,
  tagline: "Bespoke gunmaking and country attire, handcrafted since 1851.",
  email: "enquiries@pelham.example",
  phone: "+44 (0)20 7946 1851",
};

export type NavItem = { label: string; href: string };

// Footer "Explore" column
export const NAV: NavItem[] = [
  { label: "Shop", href: "#collection" },
  { label: "Shooting Grounds", href: "#grounds" },
  { label: "Sporting Agency", href: "#agency" },
  { label: "Heritage", href: "#heritage" },
  { label: "Locations", href: "#locations" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

// Full-screen mega-menu. Categories with `groups` expand a sub-column panel.
// Sub-links and pages we don't build resolve to "#" (inert placeholders).
export type MenuGroup = { heading: string; items: string[] };
export type MenuCategory = { label: string; href: string; groups?: MenuGroup[] };

export const MENU: MenuCategory[] = [
  { label: "Heritage", href: "#heritage" },
  {
    label: "Guns & Rifles",
    href: "#top",
    groups: [
      {
        heading: "Shotguns",
        items: [
          "The Sovereign Side-by-Side",
          "The Sovereign Over-&-Under",
          "The Marque Over-&-Under",
          "The Covert Side-by-Side",
        ],
      },
      {
        heading: "Rifles",
        items: ["The Sovereign Double Rifle", "The Takedown Magazine Rifle"],
      },
      { heading: "In Stock", items: ["New & Pre-Owned"] },
    ],
  },
  { label: "Gunrooms", href: "#locations" },
  { label: "Shooting Grounds", href: "#grounds" },
  { label: "Sporting Agency", href: "#agency" },
  { label: "Pelham Editions", href: "#collection" },
  { label: "News", href: "#" },
  { label: "The Reading Room", href: "#" },
  { label: "Events", href: "#events" },
  { label: "Shop", href: "#collection" },
];

export type Feature = {
  id: string;
  tag?: string;
  title: string;
  body: string;
  cta: string;
  ctaHref: string;
  image: string;
  alt: string;
  flipped: boolean;
};

export const FEATURES: Feature[] = [
  {
    id: "grounds",
    tag: "Tuition",
    title: "The Pelham Shooting Grounds",
    body:
      "Since 1931 our grounds and resident instructors have shaped some of the finest shots in the country. A place to learn, to refine and to rediscover the discipline of the gun — whatever your experience.",
    cta: "Discover more",
    ctaHref: "#events",
    image: "/img/feature-grounds.jpg",
    alt: "A couple in tweed shooting attire on a country estate terrace",
    flipped: false,
  },
  {
    id: "clothing",
    tag: "Shop",
    title: "Clothing & Accessories",
    body:
      "Our idea of modern luxury is built on traditional craft — a considered range of tailoring, knitwear and leather made to be worn hard and kept for decades. Elegant, durable and quietly timeless.",
    cta: "Shop the collection",
    ctaHref: "#collection",
    image: "/img/feature-clothing.jpg",
    alt: "Tweed country tailoring photographed on a stately terrace",
    flipped: true,
  },
  {
    id: "agency",
    tag: "Sporting Agency",
    title: "The Sporting Agency",
    body:
      "A sporting agency unlike any other. From driven days in the Highlands to expeditions further afield, our team arranges every detail — so your only concern is the bird in front of you.",
    cta: "Plan your day",
    ctaHref: "#contact",
    image: "/img/feature-agency.jpg",
    alt: "A sporting day in the field",
    flipped: false,
  },
  {
    id: "heritage",
    tag: "Heritage",
    title: "Hallmarks & Heirlooms",
    body:
      "Pelham is a hallmark of fine British gunmaking — the benchmark for craftsmanship and service that others measure themselves against. A standard we have refined, by hand, since 1851.",
    cta: "Our heritage",
    ctaHref: "#locations",
    image: "/img/feature-heritage.jpg",
    alt: "Hand-finished silk and fine accessories",
    flipped: true,
  },
];

export type Location = {
  name: string;
  lines: string[];
  image: string;
};

export const LOCATIONS: Location[] = [
  {
    name: "London Gunroom",
    lines: ["18 Aldermere Street", "Mayfair, London W1S 3PR"],
    image: "/img/loc-london.jpg",
  },
  {
    name: "The Grounds Gunroom",
    lines: ["Mereside Lane, Northwood", "London HA6 3LP"],
    image: "/img/loc-grounds.jpg",
  },
  {
    name: "Dallas Gunroom",
    lines: ["4400 Preston Center", "Dallas, Texas 75205"],
    image: "/img/loc-dallas.jpg",
  },
];

export type Product = {
  name: string;
  category: string;
  price: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  { name: "Estate Tweed Shooting Vest", category: "Clothing", price: "£645", image: "/img/products/p1.jpg" },
  { name: "Brushed Cotton Field Shirt — Indigo", category: "Clothing", price: "£195", image: "/img/products/p2.jpg" },
  { name: "Lined Bridle Leather Belt — Tan", category: "Accessories", price: "£250", image: "/img/products/p3.jpg" },
  { name: "Safari Field Jacket — Acacia", category: "Clothing", price: "£695", image: "/img/products/p4.jpg" },
  { name: "Engraved Sterling Cufflinks", category: "Accessories", price: "£345", image: "/img/products/p5.jpg" },
  { name: "Estate Tweed Flat Cap", category: "Accessories", price: "£95", image: "/img/products/p6.jpg" },
];

export type EventItem = {
  title: string;
  date: string;
  place: string;
  blurb: string;
  image: string;
};

export const EVENTS: EventItem[] = [
  {
    title: "The Pelham Breaking 80",
    date: "August 2026",
    place: "Pelham Shooting Grounds, Northwood",
    blurb:
      "A full day of instruction and friendly competition for guns chasing their first round of eighty. Lunch and tuition included.",
    image: "/img/event-1.jpg",
  },
  {
    title: "The Pelham Christmas Shoot",
    date: "December 2026",
    place: "Pelham Shooting Grounds, Northwood",
    blurb:
      "Our festive simulated game day returns — mulled wine, mince pies and high birds, with proceeds to the countryside trust.",
    image: "/img/event-2.jpg",
  },
  {
    title: "International Field Sports Convention",
    date: "January 2027",
    place: "Convention Centre, Dallas",
    blurb:
      "Meet our gunmakers and the sporting agency team in Dallas, and preview the bespoke commissions of the coming season.",
    image: "/img/event-3.jpg",
  },
];
