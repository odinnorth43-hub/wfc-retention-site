"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-gradient-to-br from-[#0A0F1E] via-[#111827] to-[#0A0F1E] relative overflow-hidden" aria-label="Final call to action">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#22C55E] opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1E40AF] opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-sm font-semibold px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
          {t("Spring Blitz pricing through June 1st", "Prix Blitz du printemps jusqu'au 1er juin")}
        </div>

        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-white tracking-tight mb-6">
          {t("Still Thinking About It?", "Vous hésitez encore?")}
        </h2>

        <p className="text-slate-400 text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
          {t(
            "Every day without a retention system, customers walk out your door and never come back. That's real money — gone.",
            "Chaque jour sans système de rétention, des clients sortent de votre porte et ne reviennent jamais. C'est de l'argent réel — perdu."
          )}
        </p>

        <p className="text-white text-lg font-semibold mb-10 max-w-2xl mx-auto">
          {t(
            "For less than $15/day, you get a complete system that builds your database, fills your seats, and grows your reviews. The question isn't whether you can afford it — it's whether you can afford not to have it.",
            "Pour moins de 15 $/jour, vous obtenez un système complet qui bâtit votre base de données, remplit vos places et fait croître vos avis. La question n'est pas si vous pouvez vous le permettre — c'est si vous pouvez vous permettre de ne PAS l'avoir."
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a href="/signup" className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold px-10 py-5 rounded-xl shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5 text-xl w-full sm:w-auto">
            {t("Start My Spring Blitz →", "Commencer mon Blitz du printemps →")}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 text-sm mb-10">
          {[
            t("✓ Your own customer database", "✓ Votre propre base de données"),
            t("✓ You control the promos", "✓ Vous contrôlez les promos"),
            t("✓ No long-term contracts", "✓ Aucun contrat à long terme"),
            t("✓ Cancel anytime", "✓ Annulez n'importe quand"),
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-1.5">{item}</span>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-slate-400 mb-3">{t("Not ready to sign up? Have more questions?", "Pas prêt à vous inscrire? Des questions?")}</p>
          <a href="#" className="inline-flex items-center gap-2 text-[#1E40AF] hover:text-blue-400 font-semibold transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {t("Book a free 15-minute call with our team", "Réservez un appel gratuit de 15 minutes")}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { value: "$2,000", label: t("Setup", "Installation") },
            { value: "$449", label: t("/month", "/mois") },
            { value: "<$15", label: t("/day for the system", "/jour pour le système") },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-extrabold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
