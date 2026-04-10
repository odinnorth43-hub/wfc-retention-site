"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useMemo } from "react";

function SpringBlitzBanner({ t }: { t: (en: string, fr: string) => string }) {
  const daysLeft = useMemo(() => {
    const now = new Date();
    const deadline = new Date("2026-06-01T00:00:00");
    const diff = deadline.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, []);

  return (
    <div className="bg-[#22C55E] text-white text-center py-3 px-4 font-bold text-sm">
      {t(
        `🌸 SPRING BLITZ — ${daysLeft} days left at this price. After June 1st, setup goes to $3,500.`,
        `🌸 BLITZ DU PRINTEMPS — ${daysLeft} jours restants à ce prix. Après le 1er juin, l'installation passe à 3 500 $.`
      )}
    </div>
  );
}

export function Pricing() {
  const { t } = useLanguage();

  const valueStack = [
    { item: t("Custom QR Code System + Branded Stickers Shipped to You", "Système de code QR personnalisé + autocollants livrés chez vous"), value: "$1,500" },
    { item: t("Your Own Customer Database (yours forever — not ours)", "Votre propre base de données clients (à vous pour toujours)"), value: "$2,000" },
    { item: t("SMS Campaign Dashboard — Send Promos Whenever YOU Want", "Tableau de bord SMS — Envoyez des promos QUAND VOUS VOULEZ"), value: "$1,500" },
    { item: t("Automated Review Funnel (5-star → Google, 1-3 → private)", "Entonnoir d'avis automatisé (5 étoiles → Google, 1-3 → privé)"), value: "$2,000" },
    { item: t("3-Message Welcome Sequence (review + promo + win-back)", "Séquence de bienvenue 3 messages (avis + promo + reconquête)"), value: "$1,000" },
    { item: t("Live 60-90 min Guided Onboarding Call (we build it WITH you)", "Appel d'intégration guidé de 60-90 min (on le bâtit AVEC vous)"), value: "$500" },
    { item: t("5,000 SMS Per Month Included", "5 000 SMS par mois inclus"), value: "$250/mo" },
    { item: t("Full Dashboard Access — Track Everything", "Accès complet au tableau de bord — Suivez tout"), value: "$500" },
  ];

  return (
    <section id="pricing" className="py-24 bg-white" aria-label="Pricing">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-[#22C55E] text-sm font-semibold px-4 py-2 rounded-full border border-emerald-100 mb-4">
            💰 {t("Your Investment", "Votre investissement")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("Here's Everything You Get", "Voici tout ce que vous obtenez")}
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            {t(
              "We didn't build a cheap tool. We built a complete customer retention system. Here's what's inside — and what it would cost to build this yourself.",
              "On n'a pas bâti un outil cheap. On a bâti un système complet de rétention. Voici ce qui est inclus — et ce que ça coûterait de le bâtir vous-même."
            )}
          </p>
        </div>

        <div className="bg-gradient-to-b from-[#0A0F1E] to-[#111827] rounded-3xl overflow-hidden shadow-2xl">
          {/* Spring Blitz Banner */}
          <SpringBlitzBanner t={t} />

          <div className="p-8 lg:p-12">
            {/* Value Stack */}
            <div className="mb-10">
              <h3 className="text-white font-bold text-xl text-center mb-8">
                {t("What You're Getting:", "Ce que vous obtenez :")}
              </h3>
              <div className="space-y-4">
                {valueStack.map((item, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-slate-200 text-sm lg:text-base">{item.item}</span>
                    </div>
                    <span className="text-slate-400 text-sm font-semibold whitespace-nowrap">
                      ({t("Value:", "Valeur :")} {item.value})
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">{t("Total Value If You Built This Yourself", "Valeur totale si vous bâtissiez ça vous-même")}</p>
                <p className="text-4xl font-extrabold text-white opacity-50">$9,250+</p>
              </div>
            </div>

            <div className="border-t border-white/10 my-8" />

            {/* Actual Price — Confident, no crossed out fake price */}
            <div className="text-center mb-10">
              <p className="text-[#22C55E] text-sm font-bold uppercase tracking-wider mb-6">
                {t("YOUR INVESTMENT", "VOTRE INVESTISSEMENT")}
              </p>

              <div className="grid sm:grid-cols-2 gap-6 max-w-lg mx-auto mb-8">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 text-sm mb-2">{t("One-Time Setup", "Installation unique")}</p>
                  <p className="text-5xl font-extrabold text-white">$2,000</p>
                  <p className="text-slate-500 text-xs mt-2">{t("Goes to $3,500 after June 1st", "Passe à 3 500 $ après le 1er juin")}</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 text-sm mb-2">{t("Monthly", "Par mois")}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <p className="text-5xl font-extrabold text-white">$449</p>
                    <span className="text-slate-400 text-lg">/{t("mo", "mois")}</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-2">{t("5,000 SMS included. Extra: $0.01/text", "5 000 SMS inclus. Extra : 0,01 $/texto")}</p>
                </div>
              </div>

              {/* ROI Math */}
              <div className="bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-2xl p-6 max-w-lg mx-auto mb-8">
                <h4 className="text-white font-bold text-lg mb-3">
                  {t("🧮 Do The Math:", "🧮 Faites le calcul :")}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {t(
                    "If your average customer spends $50 and this system brings back just 10 extra customers per month — that's $500/mo in extra revenue. You're paying $449 to make $500+. The system pays for itself from month one. And it only gets better as your database grows.",
                    "Si votre client moyen dépense 50 $ et que ce système ramène seulement 10 clients de plus par mois — c'est 500 $/mois de revenus supplémentaires. Vous payez 449 $ pour faire 500 $+. Le système se paie dès le premier mois. Et ça s'améliore à mesure que votre base de données grandit."
                  )}
                </p>
              </div>

              {/* Comparison anchor */}
              <p className="text-slate-500 text-sm mb-8">
                {t(
                  "Compare: a marketing agency charges $2,000–$5,000/month for less. We charge $449.",
                  "Comparez : une agence marketing charge 2 000–5 000 $/mois pour moins. On charge 449 $."
                )}
              </p>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold px-10 py-5 rounded-xl shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/40 transition-all duration-200 hover:-translate-y-0.5 text-xl w-full sm:w-auto"
              >
                {t("Yes — I Want This →", "Oui — Je veux ça →")}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-sm mt-4">
                {[
                  t("✓ No long-term contracts", "✓ Aucun contrat à long terme"),
                  t("✓ Cancel anytime", "✓ Annulez n'importe quand"),
                  t("✓ Your data is always yours", "✓ Vos données restent les vôtres"),
                ].map((item, i) => (
                  <span key={i} className="flex items-center gap-1.5">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee */}
        <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
          <h4 className="text-[#0A0F1E] font-bold text-lg mb-2">
            {t("🛡️ Our Guarantee", "🛡️ Notre garantie")}
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">
            {t(
              "If you don't capture at least 50 customer contacts in your first 30 days, we'll extend your onboarding support for free until you do. We only win when you win.",
              "Si vous ne capturez pas au moins 50 contacts clients dans vos 30 premiers jours, on prolonge votre accompagnement gratuitement jusqu'à ce que vous y arriviez. On gagne seulement quand vous gagnez."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
