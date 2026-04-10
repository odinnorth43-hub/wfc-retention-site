"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors duration-200 group" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="font-semibold text-[#0A0F1E] pr-4 text-base">{question}</span>
        <div className={["flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200", open ? "bg-[#22C55E] rotate-180" : "bg-slate-100 group-hover:bg-slate-200"].join(" ")}>
          <svg className={["w-4 h-4 transition-colors duration-200", open ? "text-white" : "text-slate-500"].join(" ")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      <div className={["overflow-hidden transition-all duration-300 ease-in-out", open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"].join(" ")}>
        <div className="px-6 pb-5 pt-1 border-t border-slate-100">
          <p className="text-slate-500 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const { t } = useLanguage();

  const faqs = [
    {
      question: t("How does the QR code work?", "Comment fonctionne le code QR?"),
      answer: t(
        "We create a unique QR code linked to your business. When a customer scans it, they land on a simple branded page where they enter their name and phone number to claim their offer. The whole process takes about 15 seconds. We ship custom-branded QR stickers directly to your location.",
        "On crée un code QR unique lié à votre entreprise. Quand un client le scanne, il arrive sur une page simple à votre image où il entre son nom et numéro de téléphone pour réclamer son offre. Le processus prend environ 15 secondes. On vous envoie des autocollants QR personnalisés directement chez vous."
      ),
    },
    {
      question: t("Do I need any technical skills?", "Ai-je besoin de compétences techniques?"),
      answer: t(
        "None whatsoever. Our onboarding team sets everything up with you live on a video call. You just watch and approve — we handle all the technical configuration. After setup, sending a promo is as simple as writing a text message and hitting send.",
        "Absolument aucune. Notre équipe configure tout avec vous en direct par appel vidéo. Vous regardez et approuvez — on s'occupe de toute la configuration technique. Après l'installation, envoyer une promo est aussi simple qu'écrire un texto et appuyer sur envoyer."
      ),
    },
    {
      question: t("Is it fully automated?", "Est-ce que c'est entièrement automatisé?"),
      answer: t(
        "The review funnel and welcome sequence run automatically. But YOU are in control of your promos and campaigns. You have your own dashboard where you can create and send SMS campaigns to your customer list whenever you want — a slow Tuesday, a holiday weekend, a new menu item. You decide what to say and when to say it. We just make it incredibly easy.",
        "L'entonnoir d'avis et la séquence de bienvenue fonctionnent automatiquement. Mais VOUS contrôlez vos promos et campagnes. Vous avez votre propre tableau de bord où vous pouvez créer et envoyer des campagnes SMS à votre liste quand vous voulez — un mardi tranquille, un long weekend, un nouveau menu. Vous décidez quoi dire et quand le dire. On rend juste ça incroyablement facile."
      ),
    },
    {
      question: t("How much does it cost?", "Combien ça coûte?"),
      answer: t(
        "Setup is $2,000 during our Spring Blitz (goes to $3,500 after June 1st). Monthly fee is $449/month which includes 5,000 free SMS. After that, additional texts are just $0.01 each. No hidden fees, no long-term contracts. The system typically pays for itself with just 10 extra customers per month.",
        "L'installation est normalement 5 000 $ mais en ce moment notre Blitz du printemps donne aux 50 prochaines entreprises le prix de pour 2 000 $ — c'est 60% de rabais. Le frais mensuel est de 449 $/mois qui inclut 5 000 SMS gratuits. Après, les textos supplémentaires sont seulement 0,01 $ chacun. Pas de frais cachés, pas de contrats à long terme. Le système se rentabilise typiquement avec seulement 10 clients supplémentaires par mois."
      ),
    },
    {
      question: t("Do I own my customer data?", "Est-ce que je suis propriétaire de mes données?"),
      answer: t(
        "Yes — 100%. Your customer database is YOURS. Not ours. Unlike social media followers that can be hidden by algorithms or taken away, your SMS contact list is your property. You can export it anytime. If you ever leave, your data goes with you.",
        "Oui — 100 %. Votre base de données clients est À VOUS. Pas à nous. Contrairement aux abonnés sur les réseaux sociaux qui peuvent être cachés par les algorithmes ou retirés, votre liste de contacts SMS est votre propriété. Vous pouvez l'exporter n'importe quand. Si vous partez, vos données partent avec vous."
      ),
    },
    {
      question: t("What if a customer leaves a bad review?", "Et si un client laisse un mauvais avis?"),
      answer: t(
        "Our review funnel catches unhappy customers before they post publicly. When someone rates 1-3 stars, they're directed to a private feedback form instead of Google. You receive an alert and can reach out to resolve the issue. Only 4-5 star customers are sent to your Google Reviews page.",
        "Notre entonnoir d'avis attrape les clients insatisfaits avant qu'ils publient. Quand quelqu'un donne 1-3 étoiles, il est dirigé vers un formulaire privé au lieu de Google. Vous recevez une alerte et pouvez le contacter pour résoudre le problème. Seuls les clients 4-5 étoiles sont envoyés vers votre page Google Avis."
      ),
    },
    {
      question: t("Is there a contract?", "Y a-t-il un contrat?"),
      answer: t(
        "No long-term contracts. You can cancel anytime with 30 days notice. We're confident the results will speak for themselves — but we never want you to feel locked in.",
        "Aucun contrat à long terme. Vous pouvez annuler n'importe quand avec 30 jours de préavis. On est confiants que les résultats parleront d'eux-mêmes — mais on ne veut jamais que vous vous sentiez coincé."
      ),
    },
    {
      question: t("What does onboarding include?", "Que comprend l'intégration?"),
      answer: t(
        "Your onboarding call is a live 60-90 minute session where we: configure your QR code, set up your SMS templates, build your review funnel, train you on the dashboard, and connect everything together. We also send you a demo video to review before your call so you come in prepared.",
        "Votre appel d'intégration est une session en direct de 60-90 minutes où on : configure votre code QR, met en place vos modèles SMS, bâtit votre entonnoir d'avis, vous forme sur le tableau de bord et connecte le tout. On vous envoie aussi une vidéo démo à regarder avant votre appel."
      ),
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white" aria-label="FAQ">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-50 text-slate-600 text-sm font-semibold px-4 py-2 rounded-full border border-slate-200 mb-4">
            ❓ {t("Common Questions", "Questions fréquentes")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-[#0A0F1E] tracking-tight mb-4">
            {t("Got Questions? We've Got Answers.", "Des questions? On a les réponses.")}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>

        <div className="mt-10 text-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-slate-600 mb-3 font-medium">{t("Still have questions?", "Encore des questions?")}</p>
          <a href="mailto:hello@wfcsolution.com" className="inline-flex items-center gap-2 text-[#3B82F6] hover:text-blue-700 font-semibold transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {t("Email us at hello@wfcsolution.com", "Écrivez-nous à hello@wfcsolution.com")}
          </a>
        </div>
      </div>
    </section>
  );
}
