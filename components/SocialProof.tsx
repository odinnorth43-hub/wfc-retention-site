"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const businessTypes = {
  en: [
    { icon: "🍕", name: "Restaurants" },
    { icon: "💇", name: "Salons" },
    { icon: "🏋️", name: "Gyms" },
    { icon: "☕", name: "Cafés" },
    { icon: "🛍️", name: "Retail" },
    { icon: "🍺", name: "Bars" },
    { icon: "💅", name: "Spas" },
    { icon: "🏥", name: "Clinics" },
    { icon: "🔧", name: "Auto" },
    { icon: "🏠", name: "Real Estate" },
  ],
  fr: [
    { icon: "🍕", name: "Restaurants" },
    { icon: "💇", name: "Salons" },
    { icon: "🏋️", name: "Gyms" },
    { icon: "☕", name: "Cafés" },
    { icon: "🛍️", name: "Boutiques" },
    { icon: "🍺", name: "Bars" },
    { icon: "💅", name: "Spas" },
    { icon: "🏥", name: "Cliniques" },
    { icon: "🔧", name: "Auto" },
    { icon: "🏠", name: "Immobilier" },
  ],
};

export function SocialProof() {
  const { language, t } = useLanguage();
  const types = businessTypes[language] || businessTypes.en;

  return (
    <section className="py-16 bg-white border-y border-slate-100" aria-label="Social proof">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-slate-500 font-medium mb-4">
          {t(
            "Built for any local business that depends on repeat customers",
            "Conçu pour toute entreprise locale qui dépend des clients réguliers"
          )}
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {types.map((type) => (
            <div key={type.name} className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:bg-[#22C55E]/5 hover:border-[#22C55E]/20 hover:text-[#22C55E] transition-all duration-200">
              <span>{type.icon}</span>
              <span>{type.name}</span>
            </div>
          ))}
        </div>

        {/* Anchor against alternatives */}
        <div className="bg-gradient-to-r from-[#0A0F1E] to-[#111827] rounded-2xl p-8">
          <h3 className="text-white text-xl font-extrabold text-center mb-6">
            {t("What are you spending right now to bring customers back?", "Combien dépensez-vous pour faire revenir vos clients?")}
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
              <p className="text-red-400 text-2xl font-extrabold mb-1">$2,000–$5,000</p>
              <p className="text-slate-400 text-xs">{t("/month for a marketing agency", "/mois pour une agence marketing")}</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
              <p className="text-red-400 text-2xl font-extrabold mb-1">10+ hrs</p>
              <p className="text-slate-400 text-xs">{t("/week doing it yourself", "/semaine à le faire vous-même")}</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
              <p className="text-red-400 text-2xl font-extrabold mb-1">$0</p>
              <p className="text-slate-400 text-xs">{t("spent = $0 customers coming back", "dépensé = 0 clients qui reviennent")}</p>
            </div>
          </div>
          <div className="bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-xl p-5 text-center">
            <p className="text-white text-lg font-bold mb-1">
              {t("WFC Solution: $2,000 setup + $449/mo", "WFC Solution : 2 000 $ installation + 449 $/mois")}
            </p>
            <p className="text-slate-400 text-sm">
              {t(
                "Your own customer database + SMS promos + review funnel. Done.",
                "Votre propre base de données + promos SMS + entonnoir d'avis. Point final."
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
