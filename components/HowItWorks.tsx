"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: "01",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8H3m2 8H3m18-8h.01M5 4H3m2 16H3" />
        </svg>
      ),
      title: t("Customer Scans Your QR Code", "Le client scanne votre code QR"),
      description: t(
        "Place your unique QR code at checkout, on tables, near the register, or at the entrance. One scan is all it takes.",
        "Placez votre code QR unique à la caisse, sur les tables, près du comptoir ou à l'entrée. Un seul scan suffit."
      ),
      detail: t("At checkout • On tables • At entrance", "À la caisse • Sur les tables • À l'entrée"),
      color: "#22C55E",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      number: "02",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: t("They Enter Their Info for a Deal", "Ils entrent leurs infos pour une offre"),
      description: t(
        "Your customer enters their name and phone number to claim their offer. Takes just 15 seconds — and they get something valuable in return.",
        "Votre client entre son nom et numéro de téléphone pour réclamer son offre. Ça prend 15 secondes — et il reçoit quelque chose de valeur en retour."
      ),
      detail: t("Name + phone + consent • 15 seconds", "Nom + téléphone + consentement • 15 secondes"),
      color: "#3B82F6",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      number: "03",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: t("They Get an Instant Promo", "Ils reçoivent une promo instantanée"),
      description: t(
        "Your customer instantly receives an SMS with their discount or freebie. A great first experience that makes them want to come back.",
        "Votre client reçoit instantanément un SMS avec son rabais ou cadeau. Une super première expérience qui donne envie de revenir."
      ),
      detail: t("Instant SMS • Discount or freebie", "SMS instantané • Rabais ou cadeau"),
      color: "#10B981",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      number: "04",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: t("You Own the Relationship", "Vous êtes propriétaire de la relation"),
      description: t(
        "That contact is now yours forever. Follow up anytime with SMS promos, birthday messages, review requests, and win-back campaigns — all automated.",
        "Ce contact est maintenant à vous pour toujours. Faites un suivi n'importe quand avec des promos SMS, des messages d'anniversaire, des demandes d'avis et des campagnes de reconquête — tout automatisé."
      ),
      detail: t("SMS promos • Reviews • Win-back", "Promos SMS • Avis • Reconquête"),
      color: "#1E40AF",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white" aria-label="How it works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full border border-blue-100 mb-4">
            🔄 {t("Simple Process", "Processus simple")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("How It Works — ", "Comment ça marche — ")}
            <span className="text-[#3B82F6]">{t("4 Simple Steps", "4 étapes simples")}</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            {t(
              "No complicated setup. No tech skills required. Your customers do the work — the system handles the rest.",
              "Pas de configuration compliquée. Aucune compétence technique requise. Vos clients font le travail — le système s'occupe du reste."
            )}
          </p>
        </div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#22C55E] via-[#3B82F6] via-[#10B981] to-[#1E40AF]" aria-hidden="true" />
            <div className="grid grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center group">
                  <div
                    className="relative w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110 z-10"
                    style={{ backgroundColor: step.color }}
                  >
                    <div className="text-white">{step.icon}</div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full border-2 shadow flex items-center justify-center"
                      style={{ borderColor: step.color }}>
                      <span className="text-xs font-extrabold" style={{ color: step.color }}>
                        {i + 1}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-bold text-[#0A0F1E] text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{step.description}</p>
                  <div
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full ${step.bg} border ${step.border}`}
                    style={{ color: step.color }}
                  >
                    {step.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical flow */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-md flex-shrink-0"
                  style={{ backgroundColor: step.color }}
                >
                  <div className="text-white scale-75">{step.icon}</div>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 flex-1 mt-2 bg-gradient-to-b from-slate-300 to-slate-100" aria-hidden="true" />
                )}
              </div>
              <div className="pb-8 flex-1">
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-1"
                  style={{ color: step.color }}
                >
                  {t("Step", "Étape")} {i + 1}
                </div>
                <h3 className="font-bold text-[#0A0F1E] text-lg mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-2">{step.description}</p>
                <div
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${step.bg} border ${step.border}`}
                  style={{ color: step.color }}
                >
                  {step.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="/signup"
            className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold px-10 py-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 text-lg"
          >
            {t("Claim Your Spring Blitz Spot →", "Réservez — Blitz du printemps →")}
          </a>
          <p className="mt-3 text-slate-400 text-sm">
            {t(
              "Start building your customer database today",
              "Commencez à bâtir votre base de données clients aujourd'hui"
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
