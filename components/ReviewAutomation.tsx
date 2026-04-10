"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function ReviewAutomation() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-[#F8FAFC]" aria-label="Review automation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full border border-blue-100 mb-6">
              ⭐ {t("Review Automation", "Automatisation des avis")}
            </div>
            <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-6">
              {t("Turn Happy Customers Into ", "Transformez les clients satisfaits en ")}
              <span className="text-[#1E40AF]">{t("5-Star Reviews", "avis 5 étoiles")}</span>
              {t(" — Automatically", " — automatiquement")}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              {t(
                "After every visit, your system sends a quick satisfaction check. Happy customers go straight to your Google Reviews page. Unhappy ones? Their feedback is captured privately — protecting your public reputation.",
                "Après chaque visite, votre système envoie une vérification de satisfaction rapide. Les clients satisfaits vont directement sur votre page Google Avis. Les insatisfaits? Leurs commentaires sont capturés en privé — protégeant votre réputation publique."
              )}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#0A0F1E]">{t("More Google reviews, automatically", "Plus d'avis Google, automatiquement")}</p>
                  <p className="text-slate-500 text-sm mt-0.5">
                    {t(
                      "Happy customers are guided to leave a review with a single tap — no friction.",
                      "Les clients satisfaits sont guidés pour laisser un avis en un seul clic — sans friction."
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#0A0F1E]">{t("Protect your rating from bad reviews", "Protégez votre cote des mauvais avis")}</p>
                  <p className="text-slate-500 text-sm mt-0.5">
                    {t(
                      "1–3 star ratings are captured privately, giving you a chance to make it right.",
                      "Les évaluations de 1-3 étoiles sont capturées en privé, vous donnant la chance de corriger le tir."
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#0A0F1E]">{t("Rank higher in Google Search", "Classez-vous plus haut dans Google")}</p>
                  <p className="text-slate-500 text-sm mt-0.5">
                    {t(
                      "More reviews and higher ratings = more visibility when locals search for you.",
                      "Plus d'avis et de meilleures cotes = plus de visibilité quand les gens vous cherchent."
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual Flow */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
              <h3 className="font-bold text-[#0A0F1E] text-center mb-6">
                {t("How the Review Funnel Works", "Comment fonctionne l'entonnoir d'avis")}
              </h3>

              {/* SMS Message */}
              <div className="bg-[#0A0F1E] rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-[#22C55E] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">R</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">RetainIQ System</p>
                    <p className="text-slate-400 text-xs">SMS · {t("Just now", "À l'instant")}</p>
                  </div>
                </div>
                <p className="text-white text-sm leading-relaxed">
                  {t(
                    '"Hey Marie! Thanks for visiting Café Lumière today 😊 How was your experience? Rate us:"',
                    '"Hey Marie! Merci d\'avoir visité Café Lumière aujourd\'hui 😊 Comment était votre expérience? Évaluez-nous :"'
                  )}
                </p>
                <div className="flex gap-2 mt-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      className="flex-1 py-2 rounded-lg text-center text-lg transition-colors hover:bg-white/10"
                      aria-label={`${s} star${s > 1 ? "s" : ""}`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>

              {/* Branching paths */}
              <div className="grid grid-cols-2 gap-4">
                {/* Happy path */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    4–5 ⭐
                  </div>
                  <div className="mt-2 text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                      <svg className="w-5 h-5 text-[#10B981]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="font-bold text-[#0A0F1E] text-sm mb-1">{t("Google Review Page", "Page Google Avis")}</p>
                    <p className="text-emerald-600 text-xs">{t("Redirected to leave a public review", "Redirigé pour laisser un avis public")}</p>
                    <div className="flex justify-center gap-0.5 mt-2">
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Unhappy path */}
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#EF4444] text-white text-xs font-bold px-3 py-1 rounded-full">
                    1–3 ⭐
                  </div>
                  <div className="mt-2 text-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-sm">
                      <svg className="w-5 h-5 text-[#EF4444]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <p className="font-bold text-[#0A0F1E] text-sm mb-1">{t("Private Feedback", "Rétroaction privée")}</p>
                    <p className="text-red-600 text-xs">{t("Captured privately — you can make it right", "Capturé en privé — vous pouvez corriger le tir")}</p>
                    <div className="mt-2 bg-white rounded-lg px-2 py-1">
                      <p className="text-slate-400 text-[10px]">{t("🔒 Protected from public view", "🔒 Protégé du regard public")}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Result */}
              <div className="mt-4 bg-gradient-to-r from-[#22C55E]/5 to-[#1E40AF]/5 border border-emerald-100 rounded-xl p-3 text-center">
                <p className="text-sm font-semibold text-[#0A0F1E]">
                  {t(
                    "Result: More 5-star reviews + protected reputation",
                    "Résultat : Plus d'avis 5 étoiles + réputation protégée"
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
