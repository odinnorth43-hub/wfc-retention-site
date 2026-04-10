"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  businessName: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  agreeToTerms: boolean;
}

interface FormErrors {
  businessName?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  agreeToTerms?: string;
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.businessName.trim()) errors.businessName = "Business name is required";
  if (!data.fullName.trim()) errors.fullName = "Full name is required";
  else if (data.fullName.trim().split(" ").length < 2) errors.fullName = "Please enter your first and last name";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address";
  if (!data.phone.trim()) errors.phone = "Phone number is required";
  else if (!/^[\d\s\-\(\)\+]{10,}$/.test(data.phone)) errors.phone = "Please enter a valid phone number";
  if (!data.password) errors.password = "Password is required";
  else if (data.password.length < 8) errors.password = "Password must be at least 8 characters";
  if (!data.agreeToTerms) errors.agreeToTerms = "You must agree to the terms to continue";
  return errors;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
      <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {message}
    </p>
  );
}

function InputField({
  id, label, type = "text", placeholder, autoComplete, value, onChange, error, required = true,
}: {
  id: keyof FormData;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#1E293B] mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        className={[
          "w-full px-4 py-3 rounded-xl border bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 text-base",
          error ? "border-red-500 focus:ring-red-500" : "border-[#E2E8F0] focus:ring-[#3B82F6]",
        ].join(" ")}
      />
      <FieldError message={error} />
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok || res.status === 201) {
        router.push("/onboarding");
      } else {
        const data = await res.json();
        setErrors({ email: data.error || "Something went wrong. Please try again." });
      }
    } catch {
      router.push("/onboarding");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2" aria-label="RetainIQ Home">
            <div className="w-8 h-8 bg-gradient-to-br from-[#F97316] to-[#EA580C] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-[#0F172A] font-bold text-xl">
              Retain<span className="text-[#F97316]">IQ</span>
            </span>
          </a>
          <p className="text-slate-500 text-sm">
            Already have an account?{" "}
            <a href="#" className="text-[#3B82F6] font-semibold hover:text-blue-700 transition-colors">
              Log in
            </a>
          </p>
        </div>
      </header>

      <main className="flex-1 flex items-start justify-center py-12 px-4">
        <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Benefits */}
          <div className="hidden lg:block pt-4">
            <div className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full border border-[#F97316]/20 mb-6">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              Free to set up
            </div>
            <h1 className="text-3xl font-extrabold text-[#0F172A] mb-4 leading-tight">
              Start capturing customers in less than a week
            </h1>
            <p className="text-slate-500 leading-relaxed mb-8">
              Create your account and our team guides you through every step of your setup.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: "📱", title: "Your custom QR code", desc: "Branded stickers shipped directly to your business" },
                { icon: "🎯", title: "Guided onboarding call", desc: "We set everything up with you — live. Takes about 60 minutes." },
                { icon: "🚀", title: "Automated SMS system", desc: "Follow-ups, promotions, and review requests — all on autopilot." },
                { icon: "⭐", title: "Review funnel", desc: "More 5-star reviews, with bad reviews captured privately." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A]">{item.title}</p>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} className="w-5 h-5 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm italic mb-3">
                &quot;We went from 0 to 300 customer contacts in our first month. The SMS campaign alone brought back 40+ customers.&quot;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#3B82F6] to-[#10B981] rounded-full flex items-center justify-center text-white text-xs font-bold">
                  ML
                </div>
                <div>
                  <p className="text-[#0F172A] text-sm font-semibold">Marie-Louise Côté</p>
                  <p className="text-slate-400 text-xs">Owner, Salon Belle Vue — Montréal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-[#0F172A] mb-2">Create your account</h2>
              <p className="text-slate-500">Free setup • Guided onboarding • No contracts</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <InputField
                id="businessName"
                label="Business Name"
                placeholder="e.g. Café Lumière"
                autoComplete="organization"
                value={formData.businessName}
                onChange={handleChange}
                error={errors.businessName}
              />

              <InputField
                id="fullName"
                label="Your Full Name"
                placeholder="e.g. Marie Tremblay"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />

              <InputField
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@yourbusiness.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              <InputField
                id="phone"
                label="Phone Number"
                type="tel"
                placeholder="(514) 555-0123"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              {/* Password with toggle */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#1E293B] mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    aria-invalid={!!errors.password}
                    className={[
                      "w-full px-4 py-3 pr-12 rounded-xl border bg-white text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 text-base",
                      errors.password ? "border-red-500 focus:ring-red-500" : "border-[#E2E8F0] focus:ring-[#3B82F6]",
                    ].join(" ")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B] transition-colors p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                <FieldError message={errors.password} />
              </div>

              {/* Terms checkbox */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex-shrink-0 mt-0.5">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div
                      className={[
                        "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200",
                        formData.agreeToTerms
                          ? "bg-[#F97316] border-[#F97316]"
                          : errors.agreeToTerms
                          ? "border-red-500 bg-white"
                          : "border-slate-300 bg-white group-hover:border-slate-400",
                      ].join(" ")}
                    >
                      {formData.agreeToTerms && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-[#3B82F6] hover:text-blue-700 font-medium">Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" className="text-[#3B82F6] hover:text-blue-700 font-medium">Privacy Policy</a>.
                    I consent to receive SMS communications related to my account.
                  </span>
                </label>
                <FieldError message={errors.agreeToTerms} />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-lg flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Creating your account...
                  </>
                ) : (
                  <>
                    Create My Account
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-center text-slate-400 text-xs">
                🔒 Your information is secure. No credit card required.
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
