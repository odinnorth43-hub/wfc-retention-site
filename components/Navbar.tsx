"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0F172A]/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent",
      ].join(" ")}
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group" aria-label="RetainIQ Home">
          <div className="w-8 h-8 bg-gradient-to-br from-[#F97316] to-[#EA580C] rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-200">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Retain<span className="text-[#F97316]">IQ</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-300 hover:text-white font-medium transition-colors duration-200 text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === "en" ? "fr" : "en")}
            className="border-2 border-[#22C55E] text-[#22C55E] font-bold px-3 py-1 rounded-full text-sm hover:bg-[#22C55E] hover:text-white transition-all duration-200"
            aria-label="Toggle language"
          >
            {language === "en" ? "FR" : "EN"}
          </button>
          <a
            href="/signup"
            className="text-slate-300 hover:text-white font-medium text-sm transition-colors duration-200"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Started →
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={[
          "md:hidden bg-[#0F172A]/98 backdrop-blur-md border-t border-white/10 overflow-hidden transition-all duration-300",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
        aria-hidden={!menuOpen}
      >
        <div className="px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-300 hover:text-white font-medium py-3 px-4 rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 mt-2 flex flex-col gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              className="w-full border-2 border-[#22C55E] text-[#22C55E] font-bold py-2 px-4 rounded-full text-sm hover:bg-[#22C55E] hover:text-white transition-all duration-200"
            >
              {language === "en" ? "Français 🇫🇷" : "English 🇬🇧"}
            </button>
            <a
              href="/signup"
              className="block w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold py-4 px-6 rounded-xl text-center transition-all duration-200 text-lg"
              onClick={() => setMenuOpen(false)}
            >
              Get Started — Free Setup →
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
