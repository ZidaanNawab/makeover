import {
  Calendar,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  Sparkles,
  Store,
} from "lucide-react";
import { useState } from "react";
import { FORM_SERVICE_OPTIONS, SITE_CONFIG } from "../data/services";
import {
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  submitLeadWebhook,
  trackEvent,
  validateIndianPhone,
} from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

const TODAY_ISO = new Date().toISOString().split("T")[0];

export function LeadFormSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceType: "home",
    area: "",
    date: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const activeService = selectedService || "Bridal";

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!validateIndianPhone(form.phone)) {
      nextErrors.phone = "Enter a valid 10-digit mobile / WhatsApp number.";
    }
    if (form.serviceType === "home" && !form.area.trim()) {
      nextErrors.area = "Please mention your area in Nagpur for home service.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = { ...form, service: activeService };
    const formattedMsg = formatBookingWhatsAppMessage(payload);
    const waUrl = buildWhatsAppUrl(formattedMsg);

    trackEvent("lead_form_submit", {
      service: activeService,
      serviceType: form.serviceType,
    });

    // Optional Google Sheet / Supabase webhook (non-blocking)
    submitLeadWebhook(payload);

    setSubmittedUrl(waUrl);
    setIsSubmitted(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSubmittedUrl("");
    setErrors({});
    onServiceChange?.("Bridal");
    setForm({
      name: "",
      phone: "",
      serviceType: "home",
      area: "",
      date: "",
      message: "",
    });
  };

  return (
    <section id="book-now" className="py-10 sm:py-14 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Quick Booking"
          title="Book Your Makeover or Free Call Back"
          subtitle="Takes 20 seconds. Your details open directly on Vishakha's WhatsApp for instant confirmation."
        />

        <FadeUp>
          <div className="rounded-3xl bg-charcoal/95 border border-gold/45 p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            {isSubmitted ? (
              <div className="text-center py-6 sm:py-8">
                <div className="w-14 h-14 mx-auto rounded-full bg-magenta/20 border border-magenta flex items-center justify-center mb-4">
                  <CheckCircle2
                    className="w-7 h-7 text-magenta-soft"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-gold-light">
                  Thank You, {form.name.trim()}!
                </h3>
                <p className="mt-2 text-sm text-ivory/80 max-w-md mx-auto">
                  Your booking request is ready on WhatsApp. If WhatsApp didn't
                  open automatically, tap the button below.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto gold-foil-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-obsidian"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto px-5 py-3 rounded-full border border-gold/40 text-xs font-semibold text-ivory/80 hover:text-white cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Service Type Toggle: Home Visit vs Visit Studio */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gold-light mb-2">
                    Preferred Option
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 p-1 rounded-2xl bg-obsidian border border-gold/25">
                    <button
                      type="button"
                      onClick={() => handleChange("serviceType", "home")}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        form.serviceType === "home"
                          ? "bg-magenta text-white shadow-md shadow-magenta/25"
                          : "text-ivory/75 hover:text-white"
                      }`}
                    >
                      <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Home Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange("serviceType", "studio")}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        form.serviceType === "studio"
                          ? "bg-magenta text-white shadow-md shadow-magenta/25"
                          : "text-ivory/75 hover:text-white"
                      }`}
                    >
                      <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Visit Studio
                    </button>
                  </div>
                </div>

                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-medium text-ivory/85 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      type="text"
                      required
                      placeholder="e.g. Priya Deshmukh"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-magenta-soft">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-medium text-ivory/85 mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-magenta-soft">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Dropdown + Preferred Date */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-service"
                      className="block text-xs font-medium text-ivory/85 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="lead-service"
                      value={activeService}
                      onChange={(e) => onServiceChange?.(e.target.value)}
                      className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none px-3.5 py-2.5 text-sm text-ivory"
                    >
                      {FORM_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-date"
                      className="block text-xs font-medium text-ivory/85 mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-gold/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="lead-date"
                        type="date"
                        min={TODAY_ISO}
                        value={form.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none pl-9 pr-3.5 py-2.5 text-sm text-ivory [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                {/* Conditional Area in Nagpur (only when Home Visit is selected) */}
                {form.serviceType === "home" && (
                  <div>
                    <label
                      htmlFor="lead-area"
                      className="block text-xs font-medium text-ivory/85 mb-1.5"
                    >
                      Area in Nagpur *
                    </label>
                    <div className="relative">
                      <MapPin
                        className="w-4 h-4 text-magenta-soft absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="lead-area"
                        type="text"
                        required
                        placeholder="e.g. Vaishali Nagar, Dharampeth, Manish Nagar, Sadar..."
                        value={form.area}
                        onChange={(e) => handleChange("area", e.target.value)}
                        className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none pl-9 pr-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35"
                      />
                    </div>
                    {errors.area && (
                      <p className="mt-1 text-xs text-magenta-soft">
                        {errors.area}
                      </p>
                    )}
                  </div>
                )}

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-xs font-medium text-ivory/85 mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="lead-message"
                    rows={2}
                    placeholder="e.g. Need bridal makeup + 2 family guest looks, or keratin consultation"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="w-full rounded-xl bg-obsidian border border-gold/30 focus:border-gold-light focus:outline-none px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full gold-foil-btn flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm sm:text-base font-bold text-obsidian shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Book Now on WhatsApp
                </button>

                <p className="text-center text-[11px] text-ivory/55">
                  No spam. Direct WhatsApp chat with {SITE_CONFIG.ownerName} (
                  {SITE_CONFIG.whatsappDisplay}).
                </p>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
