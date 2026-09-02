// Single source of truth — chỉ cần sửa file này để rebrand.

export const SPA = {
  name: "Nail Pro & Spa",
  tagline: "Where Beauty Meets Relaxation",
  address: "407 Fabian Dr, Aiken, SC 29803",
  phone: "(803) 642-0096",
  phoneTel: "+18036420096",
  hours: "Mon – Thu: 10:00 AM – 6:00 PM · Fri – Sat: 9:30 AM – 6:00 PM · Sun: Closed",
  hoursList: [
    { day: "Mon – Thu", time: "10:00 AM – 6:00 PM" },
    { day: "Fri – Sat", time: "9:30 AM – 6:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  bookingUrl: "https://www.newlifepos.com/web/appt/VTBOZk9EZ3dNRGM9",
  geo: { lat: 33.5607, lng: -81.7196 },
};

export const LINKS = {
  website: "/",
  google: "", // TODO: add real Google Business Profile URL
  facebook: "https://facebook.com/nailproinaiken",
  instagram: "", // TODO: add real Instagram URL
  yelp: "", // TODO: add real Yelp URL
  reviewGoogle: "", // TODO: add Google review link (g.page/r/...)
  reviewYelp: "", // TODO: add Yelp review link
  reviewFacebook: "https://facebook.com/nailproinaiken/reviews",
  messenger: "https://m.me/nailproinaiken",
  facebookPageId: "",
};

export type ServiceItem = { name: string; price: string; desc?: string };
export type ServiceCategory =
  | { id: string; label: string; layout: "detailed" | "compact"; items: ServiceItem[] }
  | { id: string; label: string; layout: "list"; groups: { label: string; items: ServiceItem[] }[] };

export const SERVICE_MENU: ServiceCategory[] = [
  {
    id: "manicure-pedicure",
    label: "Manicure & Pedicure",
    layout: "detailed",
    items: [
      { name: "Basic Manicure", price: "$20", desc: "Shaping, cuticle treatment, hand massage and polish." },
      { name: "Basic Pedicure", price: "$35", desc: "Soak, shaping, cuticle care, massage and polish." },
      { name: "Basic Manicure & Pedicure", price: "$55", desc: "Our most popular combo — full hand and foot care." },
      { name: "Basic Pedicure + Gel Manicure w/ Color", price: "$70", desc: "Complete pedicure with long-lasting gel color on hands." },
      { name: "Deluxe Pedicure", price: "$50", desc: "Basic pedicure + sugar scrub and hydrating mask." },
      { name: "Luxury Spa Pedicure", price: "$55", desc: "Deluxe + paraffin wax, hot stone massage and collagen socks." },
      { name: "Gel Pedicure", price: "$50", desc: "Long-lasting gel polish with full pedicure service." },
      { name: "Manicure with Gel Color", price: "$35", desc: "Premium gel polish that lasts 2–3 weeks chip-free." },
      { name: "Manicure with Gel French", price: "$40", desc: "Classic French tips in chip-free gel." },
    ],
  },
  {
    id: "enhancements",
    label: "Nail Enhancements",
    layout: "list",
    groups: [
      {
        label: "Acrylic",
        items: [
          { name: "Full Set", price: "$45" },
          { name: "Fill", price: "$30" },
          { name: "Pink & White Full Set", price: "$60" },
          { name: "Pink & White Fill", price: "$45" },
        ],
      },
      {
        label: "Solar / SNS",
        items: [
          { name: "Solar Full Set", price: "$65" },
          { name: "Solar Fill", price: "$50" },
          { name: "Dip Powder", price: "$45" },
        ],
      },
      {
        label: "Gel X / Builder",
        items: [
          { name: "Gel X Full Set", price: "$55" },
          { name: "Builder Gel", price: "$50" },
        ],
      },
    ],
  },
  {
    id: "addons",
    label: "Add-Ons",
    layout: "compact",
    items: [
      { name: "Polish Change (Hands)", price: "$12" },
      { name: "Polish Change (Feet)", price: "$15" },
      { name: "Gel Color on Toes", price: "$20+" },
      { name: "Gel Color on Hands", price: "$20+" },
      { name: "Take Off + Basic Manicure", price: "$30+" },
      { name: "Nail Take Off + Gel Color", price: "$35" },
      { name: "Gel Soak Off w/ Gel Color", price: "$35" },
      { name: "Paraffin Wax", price: "$7" },
      { name: "Hot Stone", price: "$5" },
      { name: "Cut Down / Nail Repair", price: "$3+" },
      { name: "French or American", price: "$5+" },
      { name: "Nail Art (per nail)", price: "$3+" },
    ],
  },
  {
    id: "waxing",
    label: "Waxing",
    layout: "compact",
    items: [
      { name: "Eyebrow", price: "$10" },
      { name: "Lip", price: "$6" },
      { name: "Sideburns", price: "$10" },
      { name: "Chin", price: "$10" },
      { name: "Facial", price: "$35" },
      { name: "Under Arms", price: "$25" },
      { name: "Bikini", price: "$35" },
      { name: "Full Legs", price: "$50" },
      { name: "Half Legs", price: "$30" },
      { name: "Full Arms", price: "$35" },
      { name: "Half Arms", price: "$25" },
      { name: "Back", price: "$45" },
      { name: "Chest", price: "$30" },
    ],
  },
  {
    id: "eyelash",
    label: "Eyelash",
    layout: "compact",
    items: [
      { name: "Eyelash Extensions", price: "$35" },
    ],
  },
];

export const TESTIMONIALS = [
  { name: "Sarah M.", text: "Absolutely the best nail salon in Aiken! The staff is friendly and the service is impeccable." },
  { name: "Jessica T.", text: "My gel manicure lasted three full weeks without a chip. Beautiful, clean and relaxing." },
  { name: "Amanda K.", text: "Luxury pedicure was heavenly — hot stone massage and paraffin were the perfect treat." },
  { name: "Megan R.", text: "I love the attention to detail. My nail art turned out exactly as I imagined." },
  { name: "Lauren B.", text: "Clean, modern and welcoming. The team always makes me feel pampered." },
  { name: "Rachel D.", text: "Hands down my go-to spot. Quality work at fair prices, every single time." },
];

export const SALON_POLICY = [
  "Please inform your nail technician of any health concerns before service.",
  "Appointments are recommended; walk-ins are welcome based on availability.",
  "Please arrive 5 minutes before your scheduled appointment.",
  "A 24-hour notice is appreciated to cancel or reschedule.",
  "Children under 10 must be supervised by an adult at all times.",
  "We reserve the right to refuse service to anyone.",
];

// Helpers — best-effort tracking, never throws
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackLink = (label: string, href: string) => {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "link_click", label, href });
    window.gtag?.("event", "link_click", { label, href });
  } catch { /* no-op */ }
  if (href && typeof window !== "undefined") {
    if (href.startsWith("tel:") || href.startsWith("mailto:")) {
      window.location.href = href;
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  }
};

export const buildBookingUrl = (source: string) => {
  try {
    const url = new URL(SPA.bookingUrl);
    url.searchParams.set("utm_source", "website");
    url.searchParams.set("utm_medium", source);
    url.searchParams.set("utm_campaign", "booking");
    return url.toString();
  } catch {
    return SPA.bookingUrl;
  }
};

// Client-side navigation to /book — registered once inside the Router (SiteLayout).
let routerNavigate: ((to: string) => void) | null = null;
export const setRouterNavigate = (fn: (to: string) => void) => {
  routerNavigate = fn;
};

export const openBooking = (source: string) => {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "booking_click", source });
    window.gtag?.("event", "booking_click", { source });
  } catch { /* no-op */ }
  if (typeof window === "undefined") return;
  const to = `/book?source=${encodeURIComponent(source)}`;
  if (routerNavigate) {
    routerNavigate(to); // instant in-app navigation, no reload
  } else {
    window.location.href = to;
  }
};
