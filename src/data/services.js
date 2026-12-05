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
  instagramHandle: "@ams_makeover_05",
  instagramUrl: "https://www.instagram.com/ams_makeover_05/",
  studio: {
    title: "Vaishali Nagar Studio",
    address:
      "31, NIT Sqr (NIT Chowk), Vaishali Nagar, Opp. Surbhi Classes, Jaiswal Celebration Road, Nagpur - 440017",
    hours: "Daily 10:00 AM – 8:30 PM · Home Visits by Appointment",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=31+NIT+Square+Vaishali+Nagar+Opp+Surbhi+Classes+Jaiswal+Celebration+Road+Nagpur+440017",
    embedUrl:
      "https://maps.google.com/maps?q=31%20NIT%20Square%20Vaishali%20Nagar%20Jaiswal%20Celebration%20Road%20Nagpur%20440017&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  offer: {
    badgeLabel: "Limited Time",
    headline: "20% OFF · Makeup, Mehandi & Nail Art",
    whatsappText:
      "Hi Vishakha! I'd like to claim the 20% OFF offer on Makeup, Mehandi & Nail Art at AM's Makeover.",
  },
  hero: {
    headline: "Salon Luxury.",
    headlineAccent: "At Your Doorstep.",
    subheadline:
      "Bridal, hair & spa services at your home in Nagpur or at our Vaishali Nagar studio.",
    trustLine: "Home Service  ·  Hair | Spa | Bridal  ·  Nagpur",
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
    description: "Hair, Spa, Bridal, Mehandi or Nail Art",
    iconName: "Sparkles",
  },
  {
    step: "02",
    title: "Home or Studio",
    description: "Doorstep in Nagpur or Vaishali Nagar",
    iconName: "MapPin",
  },
  {
    step: "03",
    title: "Get Glammed",
    description: "Salon finish by Vishakha & team",
    iconName: "Crown",
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: "hair",
    title: "Hair",
    subtitle: "Styling & Treatments",
    iconName: "Scissors",
    badge: "Home & Studio",
    services: [
      "Cut & Styling",
      "Colour & Highlights",
      "Extensions",
      "Botox & Keratin",
      "Smoothening & Straightening",
      "Temp. Straightening",
    ],
    startingPrices: [
      { name: "Temp. Straightening", price: "₹100" },
      { name: "Highlight Colour", price: "₹200" },
      { name: "Smoothening / Keratin", price: "₹3,000" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'd like a quote for Hair services at AM's Makeover.",
  },
  {
    id: "spa",
    title: "Spa",
    subtitle: "Skin, Hands & Care",
    iconName: "Flower2",
    badge: "Hygienic Care",
    services: [
      "Manicure & Pedicure",
      "Polish & Foot Facial",
      "Facial & Cleanup",
      "Hand Wax & Underarms",
      "Threading / Shaping",
      "Massage",
    ],
    startingPrices: [
      { name: "Cleanup", price: "₹150" },
      { name: "Hand Wax / Massage", price: "₹150" },
      { name: "Manicure / Pedicure", price: "₹200" },
      { name: "Foot Facial", price: "₹200" },
      { name: "Underarms", price: "₹250" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'd like to book Spa / Facial / Waxing / Mani-Pedi services.",
  },
  {
    id: "bridal",
    title: "Bridal",
    subtitle: "Brides & Family Glam",
    iconName: "Crown",
    badge: "20% OFF",
    featured: true,
    services: [
      "Bridal Makeup",
      "Bridal Mehandi",
      "Bridal Hair Styling",
      "Bridal Packages",
      "Family & Guest Glam",
    ],
    startingPrices: [
      { name: "Makeup & Mehandi", price: "20% OFF" },
      { name: "Family & Guest Glam", price: "Custom" },
      { name: "Bridal Packages", price: "On Request" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'm enquiring about Bridal Makeup / Mehandi / Family & Guest Glam packages.",
  },
];

export const EXTRA_SERVICES = [
  { name: "Nail Art", note: "20% OFF" },
  { name: "Ear Lobing (Ear Piercing)", note: null },
  { name: "Mole / Wart Remover", note: null },
];

export const PRICE_DISCLAIMER =
  "Final price depends on service & location. Message us for a quote.";

export const CLASSES_DATA = {
  eyebrow: "Learn the Art",
  title: "Skill & Creative Classes",
  tracks: [
    {
      title: "Makeup, Mehandi & Nail Art",
      description: "Hands-on training for aspiring artists.",
      tag: "Pro Course",
    },
    {
      title: "Summer Drawing & Art",
      description: "Creative vacation batches for kids.",
      tag: "For Kids",
    },
  ],
  ctaText: "Enquire on WhatsApp",
  whatsappMessage:
    "Hi Vishakha! I'd like details about your Makeup / Mehandi / Nail Art or Summer Art classes.",
};

export const GALLERY_ITEMS = [
  {
    id: "bridal-glam",
    src: "/gallery/bridal-makeup.jpg",
    alt: "Bridal makeup look by AM's Makeover Nagpur",
    category: "Bridal Makeup",
  },
  {
    id: "bridal-mehandi",
    src: "/gallery/bridal-mehandi.jpg",
    alt: "Bridal mehandi design by AM's Makeover",
    category: "Mehandi",
  },
  {
    id: "hair-keratin",
    src: "/gallery/hair-styling.jpg",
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
  "Mehandi",
  "Nail Art",
  "Classes",
  "Other",
];
