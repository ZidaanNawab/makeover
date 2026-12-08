/**
 * AM's Makeover — Single Source of Truth Configuration
 */

export const SITE_CONFIG = {
  brandName: "AM's Makeover",
  tagline: "HAIR | SPA | BRIDAL",
  ownerName: "Vishakha",
  city: "Nagpur",
  whatsappNumber: "917709044084",
  whatsappDisplay: "7709044084",
  whatsappBaseUrl: "https://wa.me/917709044084",
  callNumber: "+918010904667",
  callDisplay: "8010904667",
  instagramHandle: "@ams__makeover",
  instagramUrl: "https://www.instagram.com/ams__makeover/",
  studio: {
    heading: "AM's Makeover Studio, Vaishali Nagar, Nagpur",
    address:
      "31, NIT Sqr (NIT Chowk), Vaishali Nagar, Opp. Surbhi Classes, Jaiswal Celebration Road, Nagpur - 440017",
    hours: "Daily 10:00 AM – 8:30 PM",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=31+NIT+Square+Vaishali+Nagar+Opp+Surbhi+Classes+Jaiswal+Celebration+Road+Nagpur+440017",
    embedUrl:
      "https://maps.google.com/maps?q=31%20NIT%20Square%20Vaishali%20Nagar%20Jaiswal%20Celebration%20Road%20Nagpur%20440017&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  offer: {
    headline: "15% OFF for first-time customers on Door-to-Door (Home) Services",
    finePrint: "First home-service booking only.",
    whatsappText:
      "Hi Vishakha! I'm a new customer and I'd like to claim the 15% first-time OFF on home service at AM's Makeover.",
  },
  hero: {
    headline: "Salon Luxury.",
    headlineAccent: "At Your Doorstep.",
    subheadline: "Bridal, hair & spa services at your home in Nagpur.",
    trustLine: "Home Service · Hair | Spa | Bridal · Nagpur",
    primaryCta: "Book on WhatsApp",
    secondaryCta: "Free Call Back",
  },
  leadWebhookUrl: "",
  analytics: {
    ga4MeasurementId: "",
    metaPixelId: "",
  },
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose Service",
    description: "Hair, Spa, Bridal, Beauty, Mehandi or Nail Art",
  },
  {
    step: "02",
    title: "Book Your Slot",
    description: "We come to your doorstep in Nagpur",
  },
  {
    step: "03",
    title: "Get Glammed",
    description: "Salon finish by Vishakha & team",
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: "hair",
    title: "Hair",
    subtitle: "Styling & Treatments",
    badge: "Doorstep Care",
    accent: "gold",
    services: [
      "Cut & Styling",
      "Colour & Highlights",
      "Extensions",
      "Botox & Keratin",
      "Smoothening & Straightening",
      "Temp. Straightening",
    ],
    whatsappMessage:
      "Hi Vishakha! I'd like to book Hair services with AM's Makeover.",
  },
  {
    id: "spa",
    title: "Spa",
    subtitle: "Hands, Feet & Cleanup",
    badge: "Hygienic Care",
    accent: "gold",
    services: ["Manicure", "Pedicure", "Polish", "Foot Facial", "Cleanup"],
    whatsappMessage:
      "Hi Vishakha! I'd like to book Spa services with AM's Makeover.",
  },
  {
    id: "bridal",
    title: "Bridal",
    subtitle: "Brides & Family Glam",
    badge: "Signature Bridal",
    accent: "magenta",
    services: [
      "Bridal Makeup",
      "Bridal Mehandi",
      "Bridal Hair Styling",
      "Mehndi Ceremony Makeup",
      "Sangeet Night Makeup",
      "Family & Guest Glam",
    ],
    whatsappMessage:
      "Hi Vishakha! I'm enquiring about Bridal & Family Glam makeup with AM's Makeover.",
  },
  {
    id: "beauty",
    title: "Beauty",
    subtitle: "Glow & Essential Care",
    badge: "Glow Care",
    accent: "rose",
    services: ["Facial", "Waxing", "Head Massage", "Threading"],
    whatsappMessage:
      "Hi Vishakha! I'd like to book Beauty services (Facial / Waxing / Head Massage / Threading) with AM's Makeover.",
  },
];

export const SPECIAL_SERVICES = [
  "Nail Art",
  "Ear Lobing (Ear Piercing)",
  "Mole / Wart Remover",
];

export const QUOTE_NOTE = "Message us on WhatsApp for a quote.";

export const FOUNDER_DATA = {
  eyebrow: "Meet The Founder",
  name: "Vishakha Vaidya",
  role: "Founder & Makeup Artist",
  imageSrc: "/founder-vishakha.jpg",
  imageAlt: "Vishakha Vaidya — Founder & Makeup Artist at AM's Makeover Nagpur",
  quote:
    "Hi, I am Vishakha Makeup Artist running AM's Makeover with 6yrs experience. I have a vision to provide the best, luxurious beauty services to your convenient place.",
};

export const GALLERY_ITEMS = [
  {
    id: "bridal-glam",
    src: "/gallery/gallery-bridal.jpg",
    alt: "Bridal makeup look by AM's Makeover Nagpur",
    category: "Bridal Makeup",
  },
  {
    id: "bridal-mehandi",
    src: "/gallery/gallery-mehandi.jpg",
    alt: "Bridal mehandi design by AM's Makeover",
    category: "Mehandi",
  },
  {
    id: "hair-keratin",
    src: "/gallery/gallery-hair.jpg",
    alt: "Keratin hair styling at AM's Makeover Nagpur",
    category: "Hair & Keratin",
  },
  {
    id: "nail-art",
    src: "/gallery/nail-art.jpg",
    alt: "Gold and magenta nail art by AM's Makeover",
    category: "Nail Art",
  },
  {
    id: "spa-facial",
    src: "/gallery/spa-facial.jpg",
    alt: "Glow facial and spa care by AM's Makeover",
    category: "Spa & Facial",
  },
  {
    id: "guest-glam",
    src: "/gallery/guest-glam.jpg",
    alt: "Family and guest glam makeup in Nagpur",
    category: "Guest Glam",
  },
];

export const FORM_SERVICE_OPTIONS = [
  "Bridal",
  "Hair",
  "Spa",
  "Beauty",
  "Mehandi",
  "Nail Art",
  "Other",
];
