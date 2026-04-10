"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type DemoState = "form" | "sending" | "done";

interface Message {
  label: string;
  delay: string;
  text: string;
}

export function LiveDemo() {
  const { t } = useLanguage();
  const [state, setState] = useState<DemoState>("form");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [visibleMessages, setVisibleMessages] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages: Message[] = [
    {
      label: t("Review Request", "Demande d'avis"),
      delay: t("Sent 1 hour after visit", "Envoyé 1 heure après la visite"),
      text: t(
        `Hey! Thanks for visiting ${businessName || "Your Business"}. Got 30 seconds? A quick Google review means the world to a local business like ours. Tap here → [link] ⭐`,
        `Hey! Merci d'avoir visité ${businessName || "Votre Entreprise"}. Avez-vous 30 secondes? Un avis Google rapide, ça veut dire le monde pour une entreprise locale comme la nôtre. Cliquez ici → [lien] ⭐`
      ),
    },
    {
      label: t("Promotion", "Promotion"),
      delay: t("Sent 5 days after visit", "Envoyé 5 jours après la visite"),
      text: t(
        `Hey! 🎉 You're one of our favourites. Enjoy 15% OFF your next visit at ${businessName || "Your Business"} — this weekend only. Just show this text. We'd love to see you!`,
        `Hey! 🎉 Vous êtes un de nos préférés. Profitez de 15% DE RABAIS sur votre prochaine visite chez ${businessName || "Votre Entreprise"} — ce weekend seulement. Montrez ce texto!`
      ),
    },
    {
      label: t("Win-Back", "Reconquête"),
      delay: t("Sent after 21 days inactive", "Envoyé après 21 jours d'inactivité"),
      text: t(
        `It's been a while since your last visit and we miss you! 🍮 Come back to ${businessName || "Your Business"} this month and enjoy a complimentary dessert on us — no catch, just our way of saying hi.`,
        `Ça fait un moment depuis votre dernière visite et vous nous manquez! 🍮 Revenez chez ${businessName || "Votre Entreprise"} ce mois-ci et profitez d'un dessert gratuit — sans condition, juste notre façon de dire bonjour.`
      ),
    },
  ];

  useEffect(() => {
    if (state === "sending" && visibleMessages < messages.length) {
      const timer = setTimeout(() => {
        setVisibleMessages((v) => v + 1);
      }, visibleMessages === 0 ? 1500 : 2500);
      return () => clearTimeout(timer);
    }
    if (state === "sending" && visibleMessages >= messages.length) {
      const timer = setTimeout(() => setState("done"), 1500);
      return () => clearTimeout(timer);
    }
  }, [state, visibleMessages, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleMessages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !phone.trim()) return;
    setState("sending");
    setVisibleMessages(0);
  };

  const handleReset = () => {
    setState("form");
    setBusinessName("");
    setPhone("");
    setVisibleMessages(0);
  };

  return (
    <div className="relative w-full max-w-[320px] mx-auto">
      {/* Phone Frame */}
      <div className="relative bg-[#0A0F1E] rounded-[40px] p-3 shadow-2xl border border-white/10">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#0A0F1E] rounded-b-2xl z-10" />

        {/* Screen */}
        <div className="bg-white rounded-[32px] overflow-hidden min-h-[520px] flex flex-col">
          {/* Status Bar */}
          <div className="bg-[#0A0F1E] h-10 flex items-end justify-between px-6 pb-1">
            <span className="text-white text-[11px] font-semibold">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2.5 border border-white rounded-sm flex items-center px-0.5">
                <div className="w-2 h-1.5 bg-[#22C55E] rounded-sm" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="bg-[#0A0F1E] px-4 py-3">
            <p className="text-white font-bold text-sm text-center">
              {state === "form"
                ? t("🚀 Try It Live", "🚀 Essayez en direct")
                : businessName || t("Your Business", "Votre Entreprise")}
            </p>
            <p className="text-slate-400 text-[10px] text-center">
              {state === "form"
                ? t("See exactly what your customers will receive", "Voyez exactement ce que vos clients recevront")
                : t("Demo messages", "Messages démo")}
            </p>
          </div>

          {/* Content Area */}
          <div className="flex-1 bg-[#F0F2F5] p-3 overflow-y-auto">
            {state === "form" && (
              <form onSubmit={handleSubmit} className="space-y-3 mt-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1 block">
                    {t("Your Business Name", "Nom de votre entreprise")}
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={t("e.g. Café Lumière", "ex. Café Lumière")}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0A0F1E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22C55E] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1 block">
                    {t("Your Phone Number", "Votre numéro de téléphone")}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(514) 555-0123"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0A0F1E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22C55E] focus:border-transparent"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold py-3 rounded-xl transition-all duration-200 text-sm shadow-lg shadow-emerald-500/20"
                >
                  {t("Send Me The Demo →", "Envoyez-moi la démo →")}
                </button>
                <p className="text-[9px] text-slate-400 text-center leading-tight">
                  {t(
                    "You'll see 3 example messages — the same ones your customers would get.",
                    "Vous verrez 3 messages exemples — les mêmes que vos clients recevraient."
                  )}
                </p>
              </form>
            )}

            {(state === "sending" || state === "done") && (
              <div className="space-y-3">
                {/* Typing indicator before first message */}
                {visibleMessages === 0 && state === "sending" && (
                  <div className="flex items-end gap-2">
                    <div className="w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[8px] font-bold">W</span>
                    </div>
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}

                {messages.slice(0, visibleMessages).map((msg, i) => (
                  <div key={i} className="animate-fade-up">
                    {/* Label */}
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[9px] font-bold text-[#22C55E] uppercase tracking-wider">
                        {t("Message", "Message")} {i + 1} — {msg.label}
                      </span>
                    </div>
                    <div className="text-[8px] text-slate-400 mb-1">⏱ {msg.delay}</div>

                    {/* SMS Bubble */}
                    <div className="flex items-end gap-2">
                      <div className="w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[8px] font-bold">W</span>
                      </div>
                      <div className="bg-white rounded-2xl rounded-bl-md px-3 py-2.5 shadow-sm max-w-[240px]">
                        <p className="text-[11px] text-[#0A0F1E] leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing indicator between messages */}
                {visibleMessages > 0 && visibleMessages < messages.length && state === "sending" && (
                  <div className="flex items-end gap-2">
                    <div className="w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[8px] font-bold">W</span>
                    </div>
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}

                {state === "done" && (
                  <div className="animate-fade-up mt-4">
                    <div className="bg-[#0A0F1E] rounded-2xl p-4 text-center">
                      <p className="text-white text-xs font-bold mb-1">
                        {t("That's what your customers would see! 🎉", "Voici ce que vos clients verraient! 🎉")}
                      </p>
                      <p className="text-slate-400 text-[10px] mb-3">
                        {t(
                          "3 messages. More visits. More reviews. More revenue.",
                          "3 messages. Plus de visites. Plus d'avis. Plus de revenus."
                        )}
                      </p>
                      <a
                        href="/signup"
                        className="inline-block bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                      >
                        {t("Get This For My Business →", "Obtenir ça pour mon entreprise →")}
                      </a>
                      <button
                        onClick={handleReset}
                        className="block mx-auto mt-2 text-[10px] text-slate-500 hover:text-white transition-colors"
                      >
                        {t("Try again", "Réessayer")}
                      </button>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
