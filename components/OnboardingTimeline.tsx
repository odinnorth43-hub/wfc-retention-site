"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function OnboardingTimeline() {
  const { t } = useLanguage();

  const timelineSteps = [
    {
      number: 1,
      title: t("Sign up in 2 minutes", "Inscrivez-vous en 2 minutes"),
      description: t(
        "Create your account and tell us about your business. No credit card required.",
        "Créez votre compte et parlez-nous de votre entreprise. Pas de carte de crédit requise."
      ),
      time: t("2 minutes", "2 minutes"),
      done: true,
    },
    {
      number: 2,
      title: t("Book your onboarding call", "Réservez votre appel d'intégration"),
      description: t(
        "Pick a time that works for you. Our team sets everything up with you, live.",
        "Choisissez un moment qui vous convient. Notre équipe configure tout avec vous, en direct."
      ),
      time: t("Quick", "Rapide"),
      done: true,
    },
    {
      number: 3,
      title: t("Watch the demo video", "Regardez la vidéo démo"),
      description: t(
        "Sent to your email immediately. 8 minutes to see exactly how it works.",
        "Envoyée à votre courriel immédiatement. 8 minutes pour voir exactement comment ça fonctionne."
      ),
      time: t("Quick", "Rapide"),
      done: true,
    },
    {
      number: 4,
      title: t("Complete guided setup on your call", "Complétez la configuration guidée lors de l'appel"),
      description: t(
        "We configure your QR codes, SMS templates, and review funnel — while you watch.",
        "On configure vos codes QR, vos modèles SMS et votre entonnoir d'avis — pendant que vous regardez."
      ),
      time: t("Quick", "Rapide"),
      done: true,
    },
    {
      number: 5,
      title: t("Receive your QR stickers in the mail", "Recevez vos autocollants QR par la poste"),
      description: t(
        "Custom-branded QR stickers shipped to your location, ready to place anywhere.",
        "Autocollants QR à votre image livrés chez vous, prêts à placer n'importe où."
      ),
      time: t("Fast", "Rapide"),
      done: false,
    },
    {
      number: 6,
      title: t("Start capturing customers", "Commencez à capturer des clients"),
      description: t(
        "Your system is live. Every customer who scans is now in your database.",
        "Votre système est en ligne. Chaque client qui scanne est maintenant dans votre base de données."
      ),
      time: t("Fast", "Rapide"),
      done: false,
    },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC]" aria-label="Getting started timeline">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-100 mb-4">
            ✅ {t("Quick Launch", "Lancement rapide")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("Get Set Up Fast — We Handle Everything", "Installation rapide — On s'occupe de tout")}
          </h2>
          <p className="text-slate-500 text-lg">
            {t(
              "We guide you through every step. You'll be capturing customers fast — guaranteed.",
              "On vous guide à chaque étape. Vous capturerez des clients rapidement — garanti."
            )}
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#22C55E] to-[#10B981]"
            aria-hidden="true"
          />

          <div className="space-y-0">
            {timelineSteps.map((step, i) => (
              <div key={i} className="relative flex gap-6 pb-8 last:pb-0 group">
                <div className="flex-shrink-0 relative z-10">
                  <div
                    className={[
                      "w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 group-hover:scale-110",
                      step.done
                        ? "bg-[#10B981] border-[#10B981] text-white shadow-lg shadow-emerald-200"
                        : "bg-white border-slate-200 text-slate-400",
                    ].join(" ")}
                  >
                    {step.done ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                </div>

                <div
                  className={[
                    "flex-1 bg-white rounded-2xl p-5 border shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5",
                    step.done ? "border-emerald-100" : "border-slate-100",
                  ].join(" ")}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-[#0A0F1E] text-base">{step.title}</h3>
                    <span
                      className={[
                        "text-xs font-semibold px-2 py-1 rounded-full",
                        step.done
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-50 text-slate-500",
                      ].join(" ")}
                    >
                      {step.time}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/signup"
            className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-10 py-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 text-lg"
          >
            {t("Start Your Journey Today →", "Commencez dès aujourd'hui →")}
          </a>
          <p className="mt-3 text-slate-400 text-sm">
            {t(
              "Takes 2 minutes to sign up. No tech skills needed.",
              "L'inscription prend 2 minutes. Aucune compétence technique requise."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
