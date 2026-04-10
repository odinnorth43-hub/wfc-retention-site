"use client";

export function Hero() {
  return (
    <section
      className="relative min-h-screen hero-gradient flex items-center overflow-hidden pt-16"
      aria-label="Hero section"
    >
      {/* Background blobs */}
      <div className="blob w-96 h-96 bg-[#F97316] top-20 -left-20" aria-hidden="true" style={{ animationDelay: "0s" }} />
      <div className="blob w-64 h-64 bg-[#3B82F6] bottom-20 right-10" aria-hidden="true" style={{ animationDelay: "2s" }} />
      <div className="blob w-48 h-48 bg-[#10B981] top-1/2 left-1/3" aria-hidden="true" style={{ animationDelay: "4s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/20 text-[#F97316] text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              Trusted by 200+ local businesses in Quebec
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Turn Every Customer Into a{" "}
              <span className="relative inline-block">
                <span className="text-[#F97316]">Repeat Customer</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 8"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 6C50 2 100 1 150 4C200 7 250 3 299 6"
                    stroke="#F97316"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-[#94A3B8] text-lg lg:text-xl leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              The simple QR-based system that builds your customer database, sends automated
              follow-ups, and generates{" "}
              <span className="text-[#F59E0B] font-semibold">5-star Google reviews</span>{" "}
              — on autopilot.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <a
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold px-10 py-5 rounded-xl shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-xl"
              >
                Get Started — It&apos;s Free to Set Up →
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-slate-400">
              {[
                "✓ Guided onboarding included",
                "✓ No tech skills needed",
                "✓ Cancel anytime",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          {/* Right: Phone Mockup */}
          <div className="flex justify-center lg:justify-end" aria-hidden="true">
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-[#F97316]/20 blur-3xl rounded-full scale-75" />

              {/* Phone */}
              <div className="phone-mockup relative animate-float">
                <div className="absolute inset-0 top-8 bg-white rounded-b-[33px] overflow-hidden">
                  <PhoneScreen />
                </div>
              </div>

              {/* Floating badge — new signup */}
              <div
                className="absolute -left-12 top-12 bg-white rounded-2xl p-3 shadow-xl border border-slate-100 animate-fade-up"
                style={{ animationDelay: "0.5s", opacity: 0 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-50 rounded-full flex items-center justify-center">
                    <span className="text-base">📱</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">New signup!</p>
                    <p className="text-xs text-slate-500">Marie — Café Lumière</p>
                  </div>
                </div>
              </div>

              {/* Floating badge — new review */}
              <div
                className="absolute -right-8 bottom-24 bg-white rounded-2xl p-3 shadow-xl border border-slate-100 animate-fade-up"
                style={{ animationDelay: "0.8s", opacity: 0 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-amber-50 rounded-full flex items-center justify-center">
                    <span className="text-base">⭐</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">New review!</p>
                    <p className="text-xs text-slate-500">5 stars on Google</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 48L60 40C120 32 240 16 360 12C480 8 600 16 720 20C840 24 960 24 1080 20C1200 16 1320 8 1380 4L1440 0V48H1380C1320 48 1200 48 1080 48C960 48 840 48 720 48C600 48 480 48 360 48C240 48 120 48 60 48H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

function PhoneScreen() {
  return (
    <div className="h-full flex flex-col">
      {/* Status bar */}
      <div className="bg-[#0F172A] h-6 flex items-center justify-between px-4">
        <span className="text-white text-[9px] font-bold">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            <div className="w-5 h-2.5 border border-white rounded-sm flex items-center px-0.5">
              <div className="w-3 h-1.5 bg-[#10B981] rounded-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* App content */}
      <div className="flex-1 bg-[#F8FAFC] p-3 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0F172A] -mx-3 -mt-0 px-3 py-2 mb-3">
          <p className="text-white font-bold text-xs">Café Lumière ☕</p>
          <p className="text-[#94A3B8] text-[9px]">Get your exclusive offer</p>
        </div>

        {/* QR placeholder */}
        <div className="bg-white rounded-xl p-3 shadow-sm mb-3">
          <p className="text-[#0F172A] font-semibold text-[10px] mb-2 text-center">Scan to Claim Your Deal</p>
          <div className="relative mx-auto w-20 h-20 bg-[#0F172A] rounded-sm p-1.5 grid grid-cols-7 grid-rows-7 gap-px">
            {Array.from({ length: 49 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[1px]"
                style={{
                  background: [0,1,2,5,6,7,13,14,21,27,28,29,35,36,42,43,44,47,48].includes(i)
                    ? "#0F172A"
                    : "white",
                }}
              />
            ))}
            {/* Corner markers */}
            <div className="absolute top-1 left-1 w-5 h-5 border-[3px] border-white bg-[#0F172A] rounded-sm" />
            <div className="absolute top-1 right-1 w-5 h-5 border-[3px] border-white bg-[#0F172A] rounded-sm" />
            <div className="absolute bottom-1 left-1 w-5 h-5 border-[3px] border-white bg-[#0F172A] rounded-sm" />
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-2">10% off your next visit</p>
        </div>

        {/* SMS notification */}
        <div className="bg-[#10B981] rounded-xl p-2.5 shadow-sm mb-3">
          <div className="flex items-start gap-1.5">
            <span className="text-sm">💬</span>
            <div>
              <p className="text-white text-[9px] font-bold">SMS from Café Lumière</p>
              <p className="text-green-100 text-[9px] leading-tight">
                &quot;Thanks Marie! Show this for 10% off your next visit 🎉&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
