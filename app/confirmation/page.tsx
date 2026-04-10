import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "You're All Set! — RetainIQ",
  description: "Your account is created and onboarding is booked. Welcome to RetainIQ.",
};

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="RetainIQ Home">
            <div className="w-8 h-8 bg-gradient-to-br from-[#F97316] to-[#EA580C] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-[#0F172A] font-bold text-xl">
              Retain<span className="text-[#F97316]">IQ</span>
            </span>
          </Link>

          {/* Progress indicator — all complete */}
          <div className="flex items-center gap-2" aria-label="Setup progress">
            {["Account", "Booking", "Done"].map((step, i) => (
              <div key={step} className="flex items-center gap-1">
                {i > 0 && <div className="w-8 h-0.5 bg-[#10B981]" aria-hidden="true" />}
                <div className="w-7 h-7 bg-[#10B981] rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs text-[#10B981] font-semibold hidden sm:block">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-16">
        {/* Success animation */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-[#10B981] rounded-full mx-auto flex items-center justify-center mb-6 animate-bounce-gentle shadow-lg shadow-emerald-200">
            <svg className="w-14 h-14 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0F172A] mb-3">
            You&apos;re All Set! 🎉
          </h1>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Your account is created and your onboarding call is booked. We can&apos;t wait to get you started.
          </p>
        </div>

        {/* Summary card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8">
          <h2 className="text-lg font-bold text-[#0F172A] mb-5">Here&apos;s what happens next:</h2>
          <div className="space-y-5">
            {[
              {
                icon: "✅",
                title: "Account created",
                desc: "Your RetainIQ account is ready to go.",
                done: true,
              },
              {
                icon: "✅",
                title: "Onboarding call booked",
                desc: "You'll receive a calendar invite with the video call link.",
                done: true,
              },
              {
                icon: "📧",
                title: "Demo video sent to your email",
                desc: "Check your inbox — watch it before your call so you know what to expect.",
                done: false,
              },
              {
                icon: "📞",
                title: "Guided setup on your call",
                desc: "Our team sets up your entire system — live. No prep needed on your end.",
                done: false,
              },
              {
                icon: "📦",
                title: "QR stickers shipped to you",
                desc: "After onboarding, your branded QR stickers arrive in 3–5 business days.",
                done: false,
              },
              {
                icon: "🚀",
                title: "Start capturing customers!",
                desc: "Place your stickers, and watch your customer database grow on autopilot.",
                done: false,
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div
                  className={[
                    "w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0",
                    item.done
                      ? "bg-[#10B981]/10"
                      : "bg-slate-50 border border-slate-200",
                  ].join(" ")}
                >
                  {item.icon}
                </div>
                <div>
                  <p className={[
                    "font-semibold text-sm",
                    item.done ? "text-[#10B981]" : "text-[#0F172A]",
                  ].join(" ")}>
                    {item.title}
                  </p>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <Link
            href="#"
            className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-lg"
          >
            Go to Dashboard
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="text-slate-400 text-sm">
            Questions?{" "}
            <a href="mailto:support@retainiq.com" className="text-[#3B82F6] hover:text-blue-700 font-medium transition-colors">
              support@retainiq.com
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
