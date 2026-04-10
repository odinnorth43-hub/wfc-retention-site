"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function ProblemSection() {
  const { t } = useLanguage();

  const problems = [
    {
      stat: "67%",
      headline: t(
        "of customers never return after their first visit",
        "des clients ne reviennent jamais après leur première visite"
      ),
      body: t(
        "You spend money to get them in the door — then they're gone forever. No way to reach them, no way to bring them back.",
        "Vous dépensez pour les attirer — puis ils disparaissent. Aucun moyen de les rejoindre, aucun moyen de les faire revenir."
      ),
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      ),
    },
    {
      stat: "0",
      headline: t(
        "ways to reach customers after they leave your store",
        "façons de rejoindre vos clients après leur départ"
      ),
      body: t(
        "Without their contact info, you're invisible. You can't announce promos, invite them back, or ask for a review.",
        "Sans leurs coordonnées, vous êtes invisible. Impossible d'annoncer des promos, de les inviter à revenir ou de demander un avis."
      ),
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      ),
    },
    {
      stat: "3x",
      headline: t(
        "more revenue from existing customers vs. new ones",
        "plus de revenus des clients existants vs les nouveaux"
      ),
      body: t(
        "Your competitors who automate follow-ups are already winning this game. Every day without a retention system is revenue left on the table.",
        "Vos concurrents qui automatisent leurs suivis gagnent déjà. Chaque jour sans système de rétention, c'est de l'argent laissé sur la table."
      ),
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ];

  return (
    <section id="problem" className="py-20 bg-[#F8FAFC]" aria-label="Problem section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-sm font-semibold px-4 py-2 rounded-full border border-red-100 mb-4">
            ⚠️ {t("The Problem", "Le problème")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("You're Losing Customers Every Day — ", "Vous perdez des clients chaque jour — ")}
            <span className="text-[#EF4444]">{t("Without Knowing It", "sans le savoir")}</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            {t(
              "Most local businesses rely entirely on foot traffic and word of mouth. That's not a strategy — that's hope.",
              "La plupart des entreprises locales comptent uniquement sur le passage et le bouche-à-oreille. C'est pas une stratégie — c'est de l'espoir."
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 border border-red-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-100 transition-colors duration-200">
                {problem.icon}
              </div>
              <div className="text-4xl font-extrabold text-[#EF4444] mb-2">
                {problem.stat}
              </div>
              <h3 className="text-lg font-bold text-[#0A0F1E] mb-3">
                {problem.headline}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{problem.body}</p>
            </div>
          ))}
        </div>

        {/* Transition statement */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[#0A0F1E] text-white rounded-2xl px-8 py-6 max-w-2xl">
            <p className="text-lg font-semibold leading-relaxed">
              {t(
                "What if you could automatically capture every customer's contact info, follow up with them, and turn them into loyal regulars — ",
                "Et si vous pouviez automatiquement capturer les coordonnées de chaque client, faire un suivi avec eux et les transformer en habitués fidèles — "
              )}
              <span className="text-[#22C55E]">{t("without lifting a finger?", "sans lever le petit doigt?")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
