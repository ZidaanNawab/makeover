/**
 * AM's Makeover — /qr Link Page Configuration
 * Edit QR page URLs, labels, offer link, and tracking event names here.
 */

export const QR_PAGE_DATA = {
  title: "AM's Makeover",
  tagline: "HAIR | SPA | BRIDAL",
  subtitle: "Home Service Beauty & Bridal Makeover · Nagpur",
  logoSrc: "/logo.jpg",
  logoAlt: "AM's Makeover Logo",
  pageTitle: "AM's Makeover | Connect With Us",
  offerText: "15% OFF for first-time customers on home service",
  offerUrl:
    "https://wa.me/917709044084?text=Hi%20Vishakha!%20I%27m%20a%20new%20customer%20and%20I%27d%20like%20to%20claim%20the%2015%25%20first-time%20OFF%20on%20home%20service%20at%20AM%27s%20Makeover.",
  copyright: "© 2026 AM's Makeover",
  credit: "Website by Crve Media",
  links: [
    {
      id: "google-review",
      label: "Rate Us on Google",
      url: "https://share.google/pujE5hiKbskEoNJZS",
      icon: "star",
      variant: "primary",
      eventName: "qr_google_review",
    },
    {
      id: "whatsapp",
      label: "Book on WhatsApp",
      url: "https://wa.me/917709044084?text=Hi%20Vishakha!%20I%20found%20you%20through%20your%20QR%20code%20and%20I%27d%20like%20to%20book%20a%20service%20with%20AM%27s%20Makeover%20(Nagpur).",
      icon: "whatsapp",
      variant: "ivory",
      eventName: "qr_whatsapp",
    },
    {
      id: "instagram",
      label: "Follow on Instagram",
      url: "https://www.instagram.com/ams__makeover",
      icon: "instagram",
      variant: "ivory",
      eventName: "qr_instagram",
    },
    {
      id: "website",
      label: "Visit Our Website",
      url: "https://ams-makeover.vercel.app",
      icon: "globe",
      variant: "ivory",
      eventName: "qr_website",
    },
  ],
};
