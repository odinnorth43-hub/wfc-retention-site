"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function AdditionalServices() {
  const { t } = useLanguage();

  const services = [
    {
      icon: "🌐",
      title: t("Website Creation", "Création de site web"),
      description: t(
        "Professional, conversion-optimized websites built for local businesses. SEO-ready from day one.",
        "Sites web professionnels optimisés pour la conversion, conçus pour les entreprises locales. Prêts pour le SEO dès le jour 1."
      ),
    },
    {
      icon: "⭐",
      title: t("Google Review Management", "Gestion des avis Google"),
      description: t(
        "We respond to reviews, manage your reputation, and run campaigns to grow your rating.",
        "On répond aux avis, on gère votre réputation et on lance des campagnes pour améliorer votre cote."
      ),
    },
    {
      icon: "🤖",
      title: t("Voice AI Receptionist", "Réceptionniste IA vocale"),
      description: t(
        "Never miss a call. Our AI answers, books appointments, and qualifies leads 24/7.",
        "Ne manquez plus jamais un appel. Notre IA répond, prend des rendez-vous et qualifie les prospects 24/7."
      ),
    },
    {
      icon: "💬",
      title: t("Smart Chat Widget", "Widget de chat intelligent"),
      description: t(
        "AI-powered chat for your website that qualifies leads and books appointments automatically.",
        "Chat propulsé par l'IA pour votre site web qui qualifie les prospects et prend des rendez-vous automatiquement."
      ),
    },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC]" aria-label="Additional services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full border border-blue-100 mb-4">
            ➕ {t("More Services", "Plus de services")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-3">
            {t("Need More? We've Got You Covered", "Besoin de plus? On s'occupe de tout")}
          </h2>
          <p className="text-slate-500 text-lg">
            {t("Full marketing suite available as add-ons", "Suite marketing complète disponible en ajouts")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200 inline-block">
                {service.icon}
              </div>
              <h3 className="font-bold text-[#0A0F1E] text-base mb-2">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 border-2 border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
          >
            {t("Learn More About Our Full Suite →", "En savoir plus sur notre suite complète →")}
          </a>
        </div>
      </div>
    </section>
  );
}
