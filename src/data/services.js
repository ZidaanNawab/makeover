/**
 * AM's Makeover — Single Source of Truth Configuration
 * ---------------------------------------------------
 * Edit contact details, offer copy, services, starting prices, classes,
 * gallery items, and optional analytics/webhook URLs here.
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
    shortLandmark: "NIT Sqr (NIT Chowk), Vaishali Nagar, Nagpur",
    hours: "Open Daily: 10:00 AM – 8:30 PM (Home Visits by Appointment)",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=31+NIT+Square+Vaishali+Nagar+Opp+Surbhi+Classes+Jaiswal+Celebration+Road+Nagpur+440017",
    embedUrl:
      "https://maps.google.com/maps?q=31%20NIT%20Square%20Vaishali%20Nagar%20Jaiswal%20Celebration%20Road%20Nagpur%20440017&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  offer: {
    badgeLabel: "Limited Time",
    headline: "20% OFF on Makeup, Mehandi & Nail Art",
    ctaText: "Claim 20% OFF",
    whatsappText:
      "Hi Vishakha! I saw the 20% OFF offer on Makeup, Mehandi & Nail Art at AM's Makeover and would like to book.",
  },
  hero: {
    headline: "Salon-Quality Makeover.",
    headlineAccent: "At Your Doorstep.",
    subheadline:
      "Bridal, hair & spa services at your home or at our studio, Nagpur",
    trustChips: ["Home Service Available", "Hair | Spa | Bridal", "Nagpur"],
    primaryCta: "Book on WhatsApp",
    secondaryCta: "Get Free Call Back",
  },
  credit: "Website by Crve Media",
  // Plug in your Google Apps Script / Supabase Edge Function URL later to store leads
  leadWebhookUrl: "",
  // Tracking placeholders (replace with real IDs when ready)
  analytics: {
    ga4MeasurementId: "",
    metaPixelId: "",
  },
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose Service",
    description: "Pick Hair, Spa, Bridal, Mehandi or Nail Art.",
    iconName: "Sparkles",
  },
  {
    step: "02",
    title: "Home Visit or Studio",
    description: "Book doorstep service across Nagpur or visit Vaishali Nagar.",
    iconName: "MapPin",
  },
  {
    step: "03",
    title: "We Arrive & Glam You Up",
    description: "Relax while Vishakha & team deliver a salon-grade finish.",
    iconName: "Crown",
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: "hair",
    title: "Hair",
    subtitle: "Styling, Care & Transformation",
    iconName: "Scissors",
    badge: "Doorstep & Studio",
    services: [
      "Cut & Styling",
      "Colour & Highlights (colour)",
      "Extensions",
      "Botox & Keratin",
      "Smoothening & Straightening",
      "Temporary Straightening",
    ],
    // Verify and adjust starting prices below with the client
    startingPrices: [
      { name: "Temp. Straightening", price: "₹100" },
      { name: "Highlight Colour", price: "₹200" },
      { name: "Smoothening / Keratin / Straightening", price: "₹3,000" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'd like a quote for Hair services (Cut / Keratin / Smoothening / Highlights) at AM's Makeover.",
  },
  {
    id: "spa",
    title: "Spa",
    subtitle: "Skin, Hands, Feet & Relaxation",
    iconName: "Flower2",
    badge: "Hygienic Care",
    services: [
      "Manicure & Pedicure",
      "Polish & Foot Facial",
      "Facial & Cleanup",
      "Waxing (incl. Hand Wax & Underarms)",
      "Threading / Shaping",
      "Relaxing Massage",
    ],
    // Verify and adjust starting prices below with the client
    startingPrices: [
      { name: "Cleanup", price: "₹150" },
      { name: "Hand Wax / Massage", price: "₹150" },
      { name: "Manicure / Pedicure", price: "₹200" },
      { name: "Foot Facial", price: "₹200" },
      { name: "Underarms Wax", price: "₹250" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'd like to book Spa / Facial / Waxing / Mani-Pedi services with AM's Makeover.",
  },
  {
    id: "bridal",
    title: "Bridal",
    subtitle: "Brides, Haldi, Sangeet & Family",
    iconName: "Crown",
    badge: "20% OFF Makeup & Mehandi",
    featured: true,
    services: [
      "Bridal Makeup (HD & Signature)",
      "Bridal Mehandi",
      "Bridal Hair Styling",
      "Custom Bridal Packages",
      "Family & Guest Glam (Side makeup, mehandi & hairstyle)",
    ],
    // Verify and adjust starting packages below with the client
    startingPrices: [
      { name: "Makeup & Mehandi Offer", price: "20% OFF" },
      { name: "Family & Guest Glam", price: "Custom Quote" },
      { name: "Complete Bridal Packages", price: "On Request" },
    ],
    whatsappMessage:
      "Hi Vishakha! I'm enquiring about Bridal Makeup / Mehandi / Family & Guest Glam packages (with 20% OFF).",
  },
];

export const EXTRA_SERVICES = [
  {
    name: "Nail Art",
    note: "20% OFF",
  },
  {
    name: "Ear Lobing (Ear Piercing)",
    note: "Safe & Hygienic",
  },
  {
    name: "Mole / Wart Remover",
    note: "Studio Care",
  },
];

export const PRICE_DISCLAIMER =
  "Final price depends on service & location. Message us for a quote.";

export const CLASSES_DATA = {
  eyebrow: "Learn the Art",
  title: "Skill Courses & Creative Classes",
  subtitle:
    "Turn your passion into a skill or keep kids creatively engaged at our Vaishali Nagar studio.",
  tracks: [
    {
      title: "Makeup, Mehandi & Nail Art Classes",
      description:
        "Hands-on professional training for beginners & aspiring artists — learn bridal techniques, mehndi designs, and modern nail art.",
      tag: "Career & Hobby",
    },
    {
      title: "Summer Vacation Drawing & Art Classes",
      description:
        "Fun, guided drawing, sketching, and creative craft batches specially designed for kids during summer break.",
      tag: "For Kids",
    },
  ],
  ctaText: "Enquire for Batch & Fees",
  whatsappMessage:
    "Hi Vishakha! I'd like details about your Makeup / Mehandi / Nail Art or Summer Vacation Art classes at AM's Makeover.",
};

// Replace images inside /public/gallery/ with real client work photos (keep filenames or update src below)
export const GALLERY_ITEMS = [
  {
    id: "bridal-glam",
    src: "/gallery/bridal-makeup.jpg",
    alt: "Bridal makeup look with kundan jewellery and glowing skin by AM's Makeover Nagpur",
    category: "Bridal Makeup",
  },
  {
    id: "bridal-mehandi",
    src: "/gallery/bridal-mehandi.jpg",
    alt: "Intricate Indian bridal mehandi henna design on hands by AM's Makeover",
    category: "Mehandi Art",
  },
  {
    id: "hair-keratin",
    src: "/gallery/hair-styling.jpg",
    alt: "Glossy keratin hair smoothening and caramel highlights at AM's Makeover Nagpur",
    category: "Hair & Keratin",
  },
  {
    id: "nail-art",
    src: "/gallery/nail-art.jpg",
    alt: "Luxury magenta and metallic gold foil nail art by AM's Makeover",
    category: "Nail Art",
  },
  {
    id: "spa-facial",
    src: "/gallery/spa-facial.jpg",
    alt: "Relaxing glow facial and spa cleanup care by AM's Makeover Vaishali Nagar",
    category: "Spa & Facial",
  },
  {
    id: "guest-glam",
    src: "/gallery/guest-glam.jpg",
    alt: "Family and wedding guest glam makeup with floral gajra hairdo in Nagpur",
    category: "Family & Guest Glam",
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
