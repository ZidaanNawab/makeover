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

  const labelClass = "block text-[18px] font-bold text-black mb-2";
  const inputClass =
    "w-full min-h-[56px] rounded-xl bg-white border-2 border-gold focus:outline-none focus:ring-2 focus:ring-gold focus:border-plum px-4 py-3 text-[20px] font-medium text-black placeholder:text-black/50 transition-colors";

  return (
    <section
      id="book-now"
      className="bg-black text-ivory py-12 sm:py-16 border-t-2 border-b-2 border-gold"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Appointments"
          title="Book Your Slot"
          subtitle="Instant WhatsApp confirmation with Vishakha."
          tone="dark"
          titleAccent="gold"
        />

        <p className="text-center text-[18px] md:text-[20px] leading-[1.6] font-semibold text-gold-light mb-7 -mt-3">
          {SITE_CONFIG.offer.headline} &mdash;{" "}
          <span className="text-ivory">{SITE_CONFIG.offer.finePrint}</span>
        </p>

        <FadeUp>
          <div className="rounded-3xl bg-ivory text-black border-2 border-gold p-5 sm:p-8 shadow-2xl">
            {isSubmitted ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-blush border-2 border-magenta flex items-center justify-center mb-4">
                  <CheckCircle2
                    className="w-8 h-8 text-magenta"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-[28px] md:text-[32px] font-bold text-plum">
                  Thank you, {form.name.trim()}
                </h3>
                <p className="mt-2 text-[20px] md:text-[22px] leading-[1.6] font-medium text-black max-w-md mx-auto">
                  Your booking message is ready. Tap below if WhatsApp didn't
                  open automatically.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-magenta hover:bg-plum text-white text-[20px] font-bold transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto min-h-[56px] px-6 py-3 rounded-full border-2 border-plum text-[20px] font-bold text-plum hover:bg-blush cursor-pointer transition-colors"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Home Visit vs Studio Segmented Toggle */}
                <div>
                  <span className={labelClass}>Service Location</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-2xl sm:rounded-full bg-white border-2 border-gold">
                    <button
                      type="button"
                      onClick={() => handleChange("serviceType", "home")}
                      className={`min-h-[56px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl sm:rounded-full text-[20px] font-bold transition-all cursor-pointer ${
                        form.serviceType === "home"
                          ? "bg-magenta text-white"
                          : "text-plum hover:bg-blush"
                      }`}
                    >
                      <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
                      Home Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange("serviceType", "studio")}
                      className={`min-h-[56px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl sm:rounded-full text-[20px] font-bold transition-all cursor-pointer ${
                        form.serviceType === "studio"
                          ? "bg-magenta text-white"
                          : "text-plum hover:bg-blush"
                      }`}
                    >
                      <Store className="w-5 h-5 shrink-0" aria-hidden="true" />
                      Visit Studio
                    </button>
                  </div>
                </div>

                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-name" className={labelClass}>
                      Your Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      type="text"
                      required
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[18px] font-semibold text-plum">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-phone" className={labelClass}>
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[18px] font-semibold text-plum">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service + Date */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-service" className={labelClass}>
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
                    <label htmlFor="lead-date" className={labelClass}>
                      Preferred Date
                    </label>
                    <input
                      id="lead-date"
                      type="date"
                      min={TODAY_ISO}
                      value={form.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Area in Nagpur (Home Visit only) */}
                {form.serviceType === "home" && (
                  <div>
                    <label htmlFor="lead-area" className={labelClass}>
                      Area in Nagpur *
                    </label>
                    <input
                      id="lead-area"
                      type="text"
                      required
                      placeholder="e.g. Dharampeth, Manish Nagar"
                      value={form.area}
                      onChange={(e) => handleChange("area", e.target.value)}
                      className={inputClass}
                    />
                    {errors.area && (
                      <p className="mt-1.5 text-[18px] font-semibold text-plum">
                        {errors.area}
                      </p>
                    )}
                  </div>
                )}

                {/* Optional Message */}
                <div>
                  <label htmlFor="lead-message" className={labelClass}>
                    Notes (Optional)
                  </label>
                  <input
                    id="lead-message"
                    type="text"
                    placeholder="e.g. bridal + family looks"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[56px] flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-magenta hover:bg-plum text-white text-[20px] font-bold cursor-pointer transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Book Now on WhatsApp
                </button>

                <p className="text-center text-[18px] font-semibold text-plum">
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
