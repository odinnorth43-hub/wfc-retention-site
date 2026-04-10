"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function ValueProps() {
  const { t } = useLanguage();

  const values = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      color: "#22C55E",
      bg: "bg-emerald-50",
      title: t("Bring Customers Back", "Ramenez vos clients"),
      description: t(
        "Trigger follow-up sequences, birthday offers, and win-back campaigns from your dashboard. You decide what to send and when — the system does the heavy lifting.",
        "Lancez des séquences de suivi, des offres d'anniversaire et des campagnes de reconquête depuis votre tableau de bord. Vous décidez quoi envoyer et quand — le système fait le gros du travail."
      ),
      stat: "3x",
      statLabel: t("avg. repeat visit rate", "taux moyen de retour"),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      color: "#3B82F6",
      bg: "bg-blue-50",
      title: t("Your Database, Your Rules", "Votre base de données, vos règles"),
      description: t(
        "Every customer who scans your QR code goes into YOUR database. Not ours. You own it, you control it, you can export it anytime. No one can take it away.",
        "Chaque client qui scanne votre code QR va dans VOTRE base de données. Pas la nôtre. Vous la possédez, vous la contrôlez, vous pouvez l'exporter n'importe quand."
      ),
      stat: "100%",
      statLabel: t("your data", "vos données"),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      color: "#10B981",
      bg: "bg-emerald-50",
      title: t("Send Promos on Your Terms", "Envoyez des promos à votre rythme"),
      description: t(
        "Got a slow Tuesday? Send a flash promo to your entire list in 2 clicks. SMS has 98% open rates — your message gets seen, every time.",
        "Un mardi tranquille? Envoyez une promo flash à toute votre liste en 2 clics. Le SMS a un taux d'ouverture de 98 % — votre message est vu, à chaque fois."
      ),
      stat: "98%",
      statLabel: t("SMS open rate", "taux d'ouverture SMS"),
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      color: "#1E40AF",
      bg: "bg-blue-50",
      title: t("Grow Your Google Reviews", "Faites croître vos avis Google"),
      description: t(
        "After a visit, the system sends a satisfaction check. Happy customers get directed to Google Reviews. Unhappy ones? Their feedback is captured privately so you can fix it first.",
        "Après une visite, le système envoie une vérification de satisfaction. Les clients satisfaits sont dirigés vers Google Avis. Les insatisfaits? Leurs commentaires sont capturés en privé pour que vous puissiez corriger le tir."
      ),
      stat: "⭐",
      statLabel: t("review funnel", "entonnoir d'avis"),
    },
  ];

  return (
    <section id="features" className="py-20 bg-white" aria-label="Value propositions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 text-sm font-semibold px-4 py-2 rounded-full border border-emerald-100 mb-4">
            ⚡ {t("Features", "Fonctionnalités")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("You Stay in Control. The System Does the Work.", "Vous gardez le contrôle. Le système fait le travail.")}
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            {t(
              "One platform. Your customer database. Your promos. Your reviews. Your dashboard — we just make it dead simple.",
              "Une plateforme. Votre base de données. Vos promos. Vos avis. Votre tableau de bord — on rend tout ça ridiculement simple."
            )}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
              <div className={`w-14 h-14 rounded-2xl ${value.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`} style={{ color: value.color }}>
                {value.icon}
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-2xl font-extrabold" style={{ color: value.color }}>{value.stat}</span>
                <span className="text-xs text-slate-400 font-medium">{value.statLabel}</span>
              </div>
              <h3 className="font-bold text-[#0A0F1E] text-lg mb-3">{value.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
