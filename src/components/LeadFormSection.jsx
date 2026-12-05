import {
  CheckCircle2,
  Home,
  MessageCircle,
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
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (form.serviceType === "home" && !form.area.trim()) {
      nextErrors.area = "Please enter your area in Nagpur.";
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

  const inputClass =
    "w-full rounded-xl bg-obsidian/90 border border-white/12 focus:border-gold/70 focus:outline-none px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 transition-colors";

  return (
    <section id="book-now" className="py-8 sm:py-12">
      <div className="gold-divider mb-8 sm:mb-12" />
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Appointments"
          title="Book Your Slot"
          subtitle="Instant WhatsApp confirmation with Vishakha."
        />

        <FadeUp>
          <div className="rounded-2xl bg-charcoal/80 border border-white/10 p-5 sm:p-7">
            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-magenta/15 border border-magenta/50 flex items-center justify-center mb-3">
                  <CheckCircle2
                    className="w-6 h-6 text-magenta-soft"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ivory">
                  Thank you, {form.name.trim()}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ivory/65 max-w-sm mx-auto">
                  Your booking message is ready. Tap below if WhatsApp didn't
                  open automatically.
                </p>

                <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto gold-foil-btn inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-obsidian"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-white/15 text-xs font-medium text-ivory/75 hover:text-white cursor-pointer"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                {/* Home Visit vs Studio Segmented Toggle */}
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-obsidian border border-white/10">
                  <button
                    type="button"
                    onClick={() => handleChange("serviceType", "home")}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      form.serviceType === "home"
                        ? "bg-magenta text-white"
                        : "text-ivory/65 hover:text-ivory"
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                    Home Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange("serviceType", "studio")}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      form.serviceType === "studio"
                        ? "bg-magenta text-white"
                        : "text-ivory/65 hover:text-ivory"
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" aria-hidden="true" />
                    Visit Studio
                  </button>
                </div>

                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lead-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-magenta-soft">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className="sr-only">
                      Phone or WhatsApp Number
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="WhatsApp / Mobile Number *"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-magenta-soft">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service + Date */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="lead-service"
                      className="block text-[11px] text-ivory/55 mb-1"
                    >
                      Service
                    </label>
                    <select
                      id="lead-service"
                      value={activeService}
                      onChange={(e) => onServiceChange?.(e.target.value)}
                      className={inputClass}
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
                      className="block text-[11px] text-ivory/55 mb-1"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="lead-date"
                      type="date"
                      min={TODAY_ISO}
                      value={form.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      className={`${inputClass} [color-scheme:dark]`}
                    />
                  </div>
                </div>

                {/* Area in Nagpur (Home Visit only) */}
                {form.serviceType === "home" && (
                  <div>
                    <label htmlFor="lead-area" className="sr-only">
                      Area in Nagpur
                    </label>
                    <input
                      id="lead-area"
                      type="text"
                      required
                      placeholder="Area in Nagpur (e.g. Dharampeth, Manish Nagar) *"
                      value={form.area}
                      onChange={(e) => handleChange("area", e.target.value)}
                      className={inputClass}
                    />
                    {errors.area && (
                      <p className="mt-1 text-[11px] text-magenta-soft">
                        {errors.area}
                      </p>
                    )}
                  </div>
                )}

                {/* Optional Message */}
                <div>
                  <label htmlFor="lead-message" className="sr-only">
                    Message (Optional)
                  </label>
                  <input
                    id="lead-message"
                    type="text"
                    placeholder="Notes (optional — e.g. bridal + family looks)"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gold-foil-btn flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-semibold text-obsidian cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Book Now on WhatsApp
                </button>

                <p className="text-center text-[11px] text-ivory/45">
                  Direct WhatsApp with {SITE_CONFIG.ownerName} ({SITE_CONFIG.whatsappDisplay})
                </p>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
