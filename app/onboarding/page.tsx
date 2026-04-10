import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Your Onboarding Call — RetainIQ",
  description: "Account created! Now book your free guided onboarding call with the RetainIQ team.",
};

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2" aria-label="RetainIQ Home">
            <div className="w-8 h-8 bg-gradient-to-br from-[#22C55E] to-[#16A34A] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-[#0A0F1E] font-bold text-xl">
              Retain<span className="text-[#22C55E]">IQ</span>
            </span>
          </a>

          {/* Progress indicator */}
          <div className="flex items-center gap-2" aria-label="Setup progress">
            <div className="flex items-center gap-1">
              <div className="w-7 h-7 bg-[#10B981] rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-xs text-[#10B981] font-semibold hidden sm:block">Account</span>
            </div>
            <div className="w-8 h-0.5 bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <div className="w-7 h-7 bg-[#22C55E] rounded-full flex items-center justify-center text-white font-bold text-sm">
                2
              </div>
              <span className="text-xs text-[#22C55E] font-semibold hidden sm:block">Booking</span>
            </div>
            <div className="w-8 h-0.5 bg-slate-200" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 font-bold text-sm">
                3
              </div>
              <span className="text-xs text-slate-400 font-semibold hidden sm:block">Done</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Success banner */}
        <div className="bg-[#10B981] text-white rounded-2xl px-6 py-5 mb-10 flex items-center gap-4 shadow-lg shadow-emerald-100">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-xl">Account created! 🎉</p>
            <p className="text-emerald-100 text-sm mt-0.5">
              Welcome to RetainIQ. Now let&apos;s book your free onboarding call.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-extrabold text-[#0A0F1E] mb-3">
              Book Your Onboarding Call
            </h1>
            <p className="text-slate-500 leading-relaxed mb-6">
              Choose a time that works for you. Our team will guide you through your 
              entire setup — live on a video call. No prep required.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: "⏱️",
                  title: "60–90 minutes",
                  desc: "That&apos;s all it takes to have your full system running.",
                },
                {
                  icon: "🎥",
                  title: "Video call (Zoom/Google Meet)",
                  desc: "We&apos;ll send you the link after you book.",
                },
                {
                  icon: "🛠️",
                  title: "We do the setup for you",
                  desc: "No tech skills needed — just watch and approve.",
                },
                {
                  icon: "📦",
                  title: "QR stickers ordered after",
                  desc: "Shipped to you within 3–5 business days.",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-[#0A0F1E] text-sm">{item.title}</p>
                    <p
                      className="text-slate-500 text-sm"
                      dangerouslySetInnerHTML={{ __html: item.desc }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Can't find time */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <p className="text-sm font-semibold text-[#0A0F1E] mb-1">
                Can&apos;t find a time that works?
              </p>
              <p className="text-slate-500 text-sm">
                Email us at{" "}
                <a
                  href="mailto:onboarding@retainiq.com"
                  className="text-[#3B82F6] font-medium hover:text-blue-700 transition-colors"
                >
                  onboarding@retainiq.com
                </a>{" "}
                and we&apos;ll sort something out.
              </p>
            </div>
          </div>

          {/* Right: Calendar embed area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Calendly-style header */}
              <div className="bg-[#0A0F1E] px-6 py-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#22C55E] rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">RetainIQ Onboarding Call</p>
                  <p className="text-slate-400 text-xs">Free • 60 min</p>
                </div>
              </div>

              {/* Calendly Booking CTA */}
              <div className="p-6 text-center">
                <p className="text-slate-500 text-sm mb-6">Click below to pick a time that works for you.</p>
                <a
                  href="https://calendly.com/wfcsolution"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5 text-lg w-full"
                >
                  Book Your Onboarding Call →
                </a>
                <p className="text-slate-400 text-xs mt-3">Free • 60–90 min • Video call</p>
              </div>

              {/* Calendar placeholder (visual only) */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-slate-500 text-sm mb-1">
                    Select a date and time for your call
                  </p>
                  <p className="text-xs text-slate-400">All times shown in your local timezone</p>
                </div>

                {/* Month header */}
                <div className="flex items-center justify-between mb-4">
                  <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" aria-label="Previous month">
                    <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h3 className="font-bold text-[#0A0F1E]">April 2026</h3>
                  <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" aria-label="Next month">
                    <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 mb-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                    <div key={d} className="text-center text-xs text-slate-400 font-semibold py-1">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-1 mb-6">
                  {/* Empty days before 1st */}
                  {[1, 2, 3].map((i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                    const available = [4, 7, 8, 9, 10, 14, 15, 16, 17, 21, 22, 23, 24, 28, 29].includes(day);
                    const past = day < 4;
                    return (
                      <button
                        key={day}
                        disabled={!available || past}
                        className={[
                          "aspect-square rounded-lg text-sm font-medium transition-all duration-200",
                          available && !past
                            ? "bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E] hover:text-white cursor-pointer"
                            : "text-slate-300 cursor-not-allowed",
                          day === 8 ? "bg-[#22C55E] text-white ring-2 ring-[#22C55E] ring-offset-1" : "",
                        ].join(" ")}
                        aria-label={available && !past ? `Select April ${day}` : undefined}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Time slots */}
                <div className="border-t border-slate-100 pt-5">
                  <p className="text-sm font-semibold text-[#0A0F1E] mb-3">Available times — Wednesday, April 8</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"].map((time) => (
                      <a
                        key={time}
                        href="/confirmation"
                        className="py-2.5 px-3 border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white rounded-lg text-sm font-semibold text-center transition-all duration-200"
                      >
                        {time}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
