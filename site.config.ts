import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "OVA Cleaning",
  tagline: "Residential and commercial cleaning in Toronto and the GTA, including deep, basic, upholstery and carpet.",
  category: "Residential and commercial cleaning",
  schemaType: "LocalBusiness",
  area: "Toronto and GTA, ON",
  siteUrl: "https://ova-cleaning-ca.vercel.app",

  theme: {
    wordmark: "display",
    preset: "barber-bold-light",
    colors: { accent: "#3d8f8a" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Cleaning in Toronto and the GTA",
    headline: "Deep, basic, upholstery and carpet cleaning",
    subhead: "OVA Cleaning offers professional residential and commercial cleaning in Toronto and the GTA: deep, basic, upholstery and carpet, as listed in the bio. Deep cleans from $150, basic cleans from $120. Oven and fridge add-ons are $40. DM to book, or message on WhatsApp at 437-269-0425.",
    primaryCta: { label: "Book on WhatsApp", href: "https://wa.me/14372690425" },
    images: [
      { src: "/images/post-8.jpg", alt: "A gloved hand wiping a stainless steel fridge with OVA Cleaning", width: 720, height: 1279 },
      { src: "/images/post-4.jpg", alt: "A gloved hand cleaning a stovetop with OVA Cleaning", width: 720, height: 1279 },
      { src: "/images/post-6.jpg", alt: "A vacuum cleaning under a bed with OVA Cleaning", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Residential and commercial cleaning",
    "Deep cleans from $150, basic cleans from $120",
    "Oven and fridge add-ons, $40 each",
    "Upholstery and carpet cleaning, Toronto and the GTA",
  ],

  about: {
    title: "Welcome to OVA Cleaning",
    body: [
      "OVA Cleaning offers professional cleaning services: residential and commercial, deep, basic, upholstery and carpet, in Toronto and the GTA, as listed in the bio. DM to book.",
      "Recent posts showed before and after work in kitchens, ovens, fridges, microwaves, bathrooms and on stainless steel. Deep cleans are from $150 and basic cleans from $120. Oven and fridge add-ons are $40. Book by DM or WhatsApp at 437-269-0425.",
    ],
    image: { src: "/images/post-8.jpg", alt: "A gloved hand wiping a stainless steel fridge with OVA Cleaning", width: 720, height: 1279 },
  },

  menu: {
    label: "Services",
    title: "Cleaning services",
    variant: "list",
    showPrices: true,
    priceNote: "Starting prices as posted. DM to book, or message on WhatsApp at 437-269-0425.",
    groups: [
      {
        title: "Cleans",
        items: [
          { name: "Basic clean", description: "Listed in the bio, with a starting price posted in captions.", price: "from $120" },
          { name: "Deep clean", description: "Listed in the bio, with a starting price posted in captions.", price: "from $150" },
          { name: "Upholstery and carpet cleaning", description: "Listed in the bio." },
        ],
      },
      {
        title: "Add-ons",
        items: [
          { name: "Oven add-on", description: "Posted with deep clean pricing.", price: "$40" },
          { name: "Fridge add-on", description: "Posted with deep clean pricing.", price: "$40" },
        ],
      },
    ],
    footnote: "DM to book, or message on WhatsApp. Toronto and the GTA.",
  },

  gallery: {
    title: "Recent cleans",
    items: [
      { src: "/images/post-8.jpg", width: 720, height: 1279, alt: "A gloved hand wiping a stainless steel fridge with OVA Cleaning", caption: "Stainless steel", href: "https://www.instagram.com/p/DgQ0no4BApl/" },
      { src: "/images/post-4.jpg", width: 720, height: 1279, alt: "A gloved hand cleaning a stovetop with OVA Cleaning", caption: "Stovetop", href: "https://www.instagram.com/p/DgXdjW3htgI/" },
      { src: "/images/post-6.jpg", width: 720, height: 1280, alt: "A vacuum cleaning under a bed with OVA Cleaning", caption: "Under the bed", href: "https://www.instagram.com/p/DgU_nbVhPgA/" },
      { src: "/images/post-3.jpg", width: 1179, height: 2096, alt: "An oven door being cleaned by OVA Cleaning", caption: "Oven cleaning", href: "https://www.instagram.com/p/DgY_s1DB4wl/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "ovacleaning",
    embeds: ["https://www.instagram.com/p/DgQ0no4BApl/", "https://www.instagram.com/p/DgXdjW3htgI/", "https://www.instagram.com/p/DgU_nbVhPgA/"],
  },

  order: {
    label: "How to book",
    title: "Book a clean",
    intro: "DM to book, or message on WhatsApp at 437-269-0425. OVA Cleaning serves Toronto and the GTA.",
    headerCtaLabel: "Book on WhatsApp",
    dmMessage: "Hi OVA Cleaning! I would like to book a cleaning.\nDate:\nBasic, deep, upholstery or carpet:\nAny add-ons:",
    links: [
      { label: "Message on WhatsApp", href: "https://wa.me/14372690425" },
      { label: "Message on Instagram", href: "https://ig.me/m/ovacleaning" },
    ],
    note: "Toronto and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM to book, or message on WhatsApp at 437-269-0425." },
    { q: "Where do you work?", a: "Toronto and the GTA, as listed in the bio." },
    { q: "What are the prices?", a: "Basic cleans from $120 and deep cleans from $150, as posted. Oven and fridge add-ons are $40." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto and GTA, ON",
    phone: "437-269-0425",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/ovacleaning/" },
    ],
  },

  seo: {
    title: "OVA Cleaning | Cleaning in Toronto and the GTA",
    description: "Residential and commercial cleaning in Toronto and the GTA: deep, basic, upholstery and carpet. Deep cleans from $150, basic cleans from $120. DM or WhatsApp to book.",
    keywords: ["OVA Cleaning", "Toronto cleaning", "deep clean GTA", "oven cleaning Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
