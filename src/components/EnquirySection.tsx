"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  COMPANY,
  ENQUIRY_PRODUCT_OPTIONS,
  getWhatsAppUrl,
} from "@/data/site";
import { Reveal, SectionHeading } from "./MotionPrimitives";

interface FormState {
  name: string;
  phone: string;
  company: string;
  product: string;
  quantity: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  company: "",
  product: ENQUIRY_PRODUCT_OPTIONS[0],
  quantity: "",
  message: "",
};

export function EnquirySection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppSummary = () => {
    const lines = [
      `Hello ${COMPANY.name}, I would like to request a quotation:`,
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      form.company.trim() ? `• Company: ${form.company.trim()}` : "",
      `• Product Required: ${form.product}`,
      form.quantity.trim() ? `• Quantity: ${form.quantity.trim()}` : "",
      form.message.trim() ? `• Details: ${form.message.trim()}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.product.trim()) {
      nextErrors.product = "Please select a product category.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section
      id="enquiry"
      className="relative py-24 lg:py-32 bg-navy-950 text-white overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-grid-steel bg-grid opacity-25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Request a Quotation"
              title="Get Pricing for Bulk & Custom Orders"
              description="Share your tractor part requirements, quantities, or drawing specifications. Our team will review your enquiry and follow up promptly."
              theme="dark"
            />

            <Reveal delay={0.14} className="mt-10 space-y-5">
              <div className="rounded-xl border border-steel-400/20 bg-navy-900/70 p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/15 border border-accent-500/35">
                  <Phone className="h-5 w-5 text-accent-400" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-400">
                    Direct Sales Desk
                  </p>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="font-display text-2xl font-bold text-white hover:text-accent-400 transition-colors mt-0.5 inline-block"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <p className="text-xs text-steel-400 mt-1">
                    Call directly for urgent B2B enquiries
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-steel-400/20 bg-navy-900/70 p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/35">
                  <MessageSquareText className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-400">
                    Instant WhatsApp Option
                  </p>
                  <p className="text-sm text-steel-200 mt-1 leading-relaxed">
                    Submitting this form prepares a ready-to-send WhatsApp
                    quotation message containing all your details.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-steel-300 pt-1">
                <ShieldCheck className="h-4 w-4 text-accent-400 shrink-0" />
                <span>
                  Open to OEM buyers, dealers, distributors, and bulk trade
                  enquiries.
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right quotation form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-navy-900 p-6 sm:p-9 shadow-industrial border border-steel-200">
              {submitted ? (
                <div className="py-6 text-center sm:text-left">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-5">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-navy-900">
                    Enquiry Ready to Send
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-steel-600 leading-relaxed max-w-xl">
                    Thank you, <strong>{form.name}</strong>. Your quotation
                    request has been prepared. Click below to send it directly
                    to SS Auto Industries on WhatsApp, or call us right away.
                  </p>

                  <div className="mt-6 rounded-lg bg-steel-50 border border-steel-200 p-4 text-left text-xs sm:text-sm text-navy-900 font-mono whitespace-pre-line leading-relaxed">
                    {buildWhatsAppSummary()}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={getWhatsAppUrl(buildWhatsAppSummary())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                    >
                      <MessageSquareText className="h-4 w-4" />
                      Send Enquiry on WhatsApp
                    </a>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors"
                    >
                      <Phone className="h-4 w-4 text-accent-400" />
                      Call Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-steel-300 hover:bg-steel-100 text-steel-700 font-medium text-sm transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-steel-100 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-navy-900">
                        Quotation Form
                      </h3>
                      <p className="text-xs sm:text-sm text-steel-500 mt-0.5">
                        Fields marked with * are required
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-navy-900 text-white">
                      B2B RFQ
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="rfq-name"
                        className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Your full name"
                        className={`w-full rounded-md border px-4 py-3 text-sm text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition ${
                          errors.name ? "border-red-500" : "border-steel-200"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-phone"
                        className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                      >
                        Phone *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full rounded-md border px-4 py-3 text-sm text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition ${
                          errors.phone ? "border-red-500" : "border-steel-200"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="rfq-company"
                        className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField("company", e.target.value)}
                        placeholder="Business / Dealership name"
                        className="w-full rounded-md border border-steel-200 px-4 py-3 text-sm text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-quantity"
                        className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                      >
                        Quantity
                      </label>
                      <input
                        id="rfq-quantity"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => updateField("quantity", e.target.value)}
                        placeholder="e.g. 500 pcs / Monthly order"
                        className="w-full rounded-md border border-steel-200 px-4 py-3 text-sm text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-product"
                      className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                    >
                      Product Required *
                    </label>
                    <select
                      id="rfq-product"
                      required
                      value={form.product}
                      onChange={(e) => updateField("product", e.target.value)}
                      className="w-full rounded-md border border-steel-200 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition"
                    >
                      {ENQUIRY_PRODUCT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-message"
                      className="block text-xs font-mono uppercase tracking-wider text-steel-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Share part specifications, dimensions, tractor model compatibility, or delivery location..."
                      className="w-full rounded-md border border-steel-200 px-4 py-3 text-sm text-navy-900 placeholder:text-steel-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-md bg-accent-500 hover:bg-accent-600 text-white font-semibold text-sm sm:text-base tracking-wide transition-all shadow-glow-accent"
                  >
                    <Send className="h-4 w-4" />
                    Request Quotation
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
