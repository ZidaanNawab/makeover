import { SITE_CONFIG } from "../data/services";

/**
 * Build a prefilled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage ||
      "Hi Vishakha! I'd like to book a service with AM's Makeover (Nagpur)."
  );
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${text}`;
}

/**
 * Format lead form payload into a clean WhatsApp message.
 */
export function formatBookingWhatsAppMessage(form) {
  const lines = [
    `*New Booking Request — ${SITE_CONFIG.brandName}*`,
    `• *Name:* ${form.name.trim()}`,
    `• *Phone / WhatsApp:* ${form.phone.trim()}`,
    `• *Service:* ${form.service}`,
    `• *Service Mode:* ${form.serviceType === "home" ? "Home Visit (Doorstep)" : "Visit Studio (Vaishali Nagar)"}`,
  ];

  if (form.serviceType === "home" && form.area.trim()) {
    lines.push(`• *Area in Nagpur:* ${form.area.trim()}`);
  }
  if (form.date) {
    lines.push(`• *Preferred Date:* ${form.date}`);
  }
  if (form.message.trim()) {
    lines.push(`• *Notes:* ${form.message.trim()}`);
  }

  lines.push("", "Please share availability & quote. Thank you!");
  return lines.join("\n");
}

/**
 * Validate an Indian 10-digit mobile number (ignores +91, 0 prefix, spaces, dashes).
 */
export function validateIndianPhone(rawPhone) {
  const digits = rawPhone.replace(/\D/g, "");
  const normalized =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;

  return /^[6-9]\d{9}$/.test(normalized);
}

/**
 * Read optional ?src= tracking parameter (e.g. ?src=qr) and persist per session.
 */
export function getTrafficSource() {
  if (typeof window === "undefined") return "direct";

  const param = new URLSearchParams(window.location.search).get("src");
  if (param) {
    try {
      window.sessionStorage.setItem("ams_traffic_src", param);
    } catch {
      // Ignore storage errors in private browsing
    }
    return param;
  }

  try {
    return window.sessionStorage.getItem("ams_traffic_src") || "direct";
  } catch {
    return "direct";
  }
}

/**
 * Fire conversion events to GA4 (gtag) and Meta Pixel (fbq) if configured.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;

  const trafficSource = getTrafficSource();
  const enrichedParams = {
    ...params,
    traffic_source: trafficSource,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, enrichedParams);
  }

  if (typeof window.fbq === "function") {
    if (eventName === "lead_form_submit") {
      window.fbq("track", "Lead", enrichedParams);
    } else if (
      eventName === "whatsapp_click" ||
      eventName === "call_click" ||
      eventName === "qr_whatsapp"
    ) {
      window.fbq("track", "Contact", { action: eventName, ...enrichedParams });
    } else {
      window.fbq("trackCustom", eventName, enrichedParams);
    }
  }
}

/**
 * Optional webhook integration for Google Apps Script / Supabase Edge Function.
 * Fails silently in the UI so WhatsApp booking always succeeds immediately.
 */
export async function submitLeadWebhook(leadPayload) {
  const url = SITE_CONFIG.leadWebhookUrl;
  if (!url) return { skipped: true };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...leadPayload,
        source: "ams-makeover-landing",
        trafficSource: getTrafficSource(),
        submittedAt: new Date().toISOString(),
      }),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
