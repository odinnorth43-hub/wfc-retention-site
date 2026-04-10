"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const customers = [
  { name: "Marie Tremblay", phone: "(514) 555-0123", status: "VIP" },
  { name: "Jean-François Roy", phone: "(438) 555-0456", status: "Regular" },
  { name: "Sophie Lavoie", phone: "(514) 555-0789", status: "New" },
  { name: "Pierre Gagnon", phone: "(450) 555-0321", status: "VIP" },
  { name: "Luc Bergeron", phone: "(450) 555-0198", status: "Regular" },
  { name: "Isabelle Côté", phone: "(514) 555-0642", status: "New" },
];

export function DashboardPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-[#0A0F1E]" aria-label="Dashboard preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-2 rounded-full border border-white/20 mb-4">
            📊 {t("Your Dashboard", "Votre tableau de bord")}
          </div>
          <h2 className="text-[clamp(2rem,3.5vw,2.625rem)] font-extrabold text-white tracking-tight mb-4">
            {t("Your Database. Your Promos. ", "Votre base de données. Vos promos. ")}
            <span className="text-[#22C55E]">{t("Your Control.", "Votre contrôle.")}</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {t(
              "See every customer who scanned your QR code. Write your own promos. Send them to your entire list in 2 clicks.",
              "Voyez chaque client qui a scanné votre code QR. Écrivez vos propres promos. Envoyez-les à toute votre liste en 2 clics."
            )}
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="bg-[#111827] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          {/* Dashboard header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#22C55E] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-white font-bold">WFC Solution Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-400 rounded-full" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="w-3 h-3 bg-green-400 rounded-full" />
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* LEFT: Customer Phone Number List */}
              <div className="bg-[#0A0F1E] rounded-xl border border-white/5 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                  <h3 className="text-white font-semibold text-sm">{t("📱 Customer Database", "📱 Base de données clients")}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">{customers.length} {t("contacts", "contacts")}</span>
                    <button className="text-xs text-[#22C55E] hover:text-green-400 transition-colors font-semibold">
                      {t("Export ↓", "Exporter ↓")}
                    </button>
                  </div>
                </div>

                {/* Search bar */}
                <div className="px-4 py-2 border-b border-white/5">
                  <div className="bg-[#111827] rounded-lg px-3 py-2 flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-slate-500 text-xs">{t("Search contacts...", "Rechercher un contact...")}</span>
                  </div>
                </div>

                {/* Contact list */}
                <div className="divide-y divide-white/5">
                  {customers.map((customer, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-transparent" defaultChecked={i < 3} readOnly />
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1E40AF] to-[#22C55E] flex items-center justify-center text-white text-xs font-bold">
                          {customer.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{customer.name}</p>
                          <p className="text-slate-400 text-xs">{customer.phone}</p>
                        </div>
                      </div>
                      <span
                        className={[
                          "text-xs font-semibold px-2 py-0.5 rounded-full",
                          customer.status === "VIP"
                            ? "bg-blue-900/30 text-blue-400"
                            : customer.status === "Regular"
                            ? "bg-emerald-900/30 text-emerald-400"
                            : "bg-slate-700/30 text-slate-400",
                        ].join(" ")}
                      >
                        {customer.status === "New" ? t("New", "Nouveau") : customer.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Select all */}
                <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{t("3 selected", "3 sélectionnés")}</span>
                  <button className="text-xs text-[#1E40AF] hover:text-blue-300 font-semibold">{t("Select All", "Tout sélectionner")}</button>
                </div>
              </div>

              {/* RIGHT: SMS Composer */}
              <div className="space-y-4">
                {/* Compose SMS */}
                <div className="bg-[#0A0F1E] rounded-xl p-5 border border-white/5">
                  <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                    ✍️ {t("Write Your Promo", "Écrivez votre promo")}
                  </h3>

                  {/* Message input */}
                  <div className="bg-[#111827] rounded-xl p-4 border border-white/10 mb-4">
                    <p className="text-white text-sm leading-relaxed">
                      {t(
                        'Hey {first_name}! 🎉 This weekend only — show this text for 20% off your next order at The Maple Grill. We\'d love to see you!',
                        'Hey {first_name}! 🎉 Ce weekend seulement — montrez ce texto pour 20% de rabais sur votre prochaine commande au Maple Grill. On a hâte de vous revoir!'
                      )}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-slate-500 text-xs">142 {t("characters", "caractères")}</span>
                      <div className="flex items-center gap-2">
                        <button className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5">
                          {"{first_name}"}
                        </button>
                        <button className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5">
                          {"{business}"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Send controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400 text-xs">📤 {t("Sending to", "Envoyer à")} <strong className="text-white">3</strong> {t("contacts", "contacts")}</span>
                    </div>
                    <button className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2">
                      {t("Send Now", "Envoyer")}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Review Performance */}
                <div className="bg-[#0A0F1E] rounded-xl p-5 border border-white/5">
                  <h3 className="text-white font-semibold text-sm mb-3">⭐ {t("Review Performance", "Performance des avis")}</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl font-extrabold text-white">4.9</span>
                    <div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => (
                          <svg key={s} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-slate-400 text-xs mt-0.5">{t("Google rating preview", "Aperçu cote Google")}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { stars: "5", pct: 78, color: "#22C55E" },
                      { stars: "4", pct: 15, color: "#1E40AF" },
                      { stars: "1–3", pct: 7, color: "#EF4444" },
                    ].map((row) => (
                      <div key={row.stars} className="flex items-center gap-2">
                        <span className="text-slate-400 text-xs w-8">{row.stars}</span>
                        <div className="flex-1 bg-[#111827] rounded-full h-1.5">
                          <div className="h-full rounded-full" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
                        </div>
                        <span className="text-slate-400 text-xs w-8 text-right">{row.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom note */}
            <div className="text-center mt-6">
              <p className="text-slate-500 text-xs italic">
                {t("Dashboard preview — your data populates as customers scan your QR code", "Aperçu du tableau de bord — vos données se remplissent quand les clients scannent votre code QR")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
