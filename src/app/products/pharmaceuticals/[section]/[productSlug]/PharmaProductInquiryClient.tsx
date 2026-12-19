"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, User, Mail, Phone, MessageSquare, Pill } from "lucide-react";

interface Props {
  productName: string;
  strengths: string[];
  dosageForm: string;
  subGroup?: string;
}

export const PharmaProductInquiryClient: React.FC<Props> = ({
  productName,
  strengths,
  dosageForm,
  subGroup,
}) => {
  const defaultStrength =
    strengths.length > 1 ? strengths.join(" / ") : strengths[0] || "";

  const [selectedStrength, setSelectedStrength] = useState(defaultStrength);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fullProductLabel = selectedStrength
    ? `${productName} (${selectedStrength})`
    : productName;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Valid email required";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not specified",
          product: fullProductLabel,
          subject: `Product Enquiry: ${fullProductLabel} - from ${formData.name}`,
          message: `Dosage Form: ${dosageForm}${subGroup ? ` (${subGroup})` : ""}\nProduct Name: ${productName}${
            selectedStrength ? `\nStrength: ${selectedStrength}` : ""
          }\n\n${formData.message}`,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setSubmitError(data.error || "Failed to send inquiry. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setSubmitError("Failed to connect. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 md:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-md">
      <div className="mb-4">
        <span className="text-[11px] font-bold text-[#d97706] uppercase tracking-wider block mb-1">
          Direct Product Inquiry
        </span>
        <h3 className="text-xl font-extrabold text-[#092b63]">
          Inquire for This Product
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          The product name is automatically added to your inquiry below.
        </p>
      </div>

      {isSuccess ? (
        <div className="py-6 text-center space-y-3 bg-emerald-50/60 rounded-xl border border-emerald-200/60 p-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-[#3fa56b]">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="text-base font-bold text-[#092b63]">Inquiry Sent Successfully!</h4>
          <p className="text-xs text-slate-600">
            Thank you! Your inquiry for{" "}
            <strong className="text-[#092b63]">{fullProductLabel}</strong> has been emailed to our team.
          </p>
          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="text-xs font-semibold text-[#092b63] hover:underline pt-2 inline-block cursor-pointer"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {submitError && (
            <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600">
              {submitError}
            </div>
          )}

          {/* Auto-added Product Name & Strength Selector */}
          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2.5">
            <div>
              <label className="block text-[11px] font-bold text-[#092b63] uppercase tracking-wider mb-1">
                Product Name (Auto-added)
              </label>
              <div className="relative">
                <Pill className="w-4 h-4 text-[#092b63] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={productName}
                  readOnly
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-blue-200 bg-white text-xs sm:text-sm font-semibold text-[#092b63] outline-none"
                />
              </div>
            </div>

            {strengths.length > 0 && (
              <div>
                <label className="block text-[11px] font-bold text-[#092b63] uppercase tracking-wider mb-1">
                  Select Strength
                </label>
                <select
                  value={selectedStrength}
                  onChange={(e) => setSelectedStrength(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-blue-200 bg-white text-xs sm:text-sm font-medium text-slate-800 outline-none focus:border-[#092b63]"
                >
                  {strengths.length > 1 && (
                    <option value={strengths.join(" / ")}>
                      All Strengths ({strengths.join(" / ")})
                    </option>
                  )}
                  {strengths.map((str) => (
                    <option key={str} value={str}>
                      {str}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Your Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs sm:text-sm outline-none transition-colors ${
                  errors.name ? "border-red-400 bg-red-50/30" : "border-slate-300 focus:border-[#092b63]"
                }`}
                placeholder="e.g. Robert Smith"
              />
            </div>
            {errors.name && <p className="text-[11px] text-red-500 mt-0.5">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs sm:text-sm outline-none transition-colors ${
                  errors.email ? "border-red-400 bg-red-50/30" : "border-slate-300 focus:border-[#092b63]"
                }`}
                placeholder="e.g. robert@example.com"
              />
            </div>
            {errors.email && <p className="text-[11px] text-red-500 mt-0.5">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Phone / WhatsApp <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-[#092b63]"
                placeholder="e.g. +91 98765 43210"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Quantity / Requirement *
            </label>
            <div className="relative">
              <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs sm:text-sm outline-none transition-colors resize-none ${
                  errors.message ? "border-red-400 bg-red-50/30" : "border-slate-300 focus:border-[#092b63]"
                }`}
                placeholder={`Enter quantity, packaging, or target country for ${fullProductLabel}...`}
              />
            </div>
            {errors.message && <p className="text-[11px] text-red-500 mt-0.5">{errors.message}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#092b63] hover:bg-[#123f91] text-white font-bold text-xs sm:text-sm transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-1"
          >
            {isSubmitting ? (
              <span>Sending Inquiry...</span>
            ) : (
              <>
                <span>Submit Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
