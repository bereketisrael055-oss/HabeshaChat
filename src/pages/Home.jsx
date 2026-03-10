import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import translations from "../components/chat/translations";
import HeroSection from "../components/chat/HeroSection";
import FeaturesSection from "../components/chat/FeaturesSection";
import HowItWorks from "../components/chat/HowItWorks";

export default function Home() {
  const [lang, setLang] = useState(() => localStorage.getItem("habesha-lang") || "en");
  const navigate = useNavigate();
  const t = translations[lang];

  const handleStart = () => {
    navigate(createPageUrl("VideoChat"));
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection t={t} onStart={handleStart} />
      <HowItWorks t={t} />
      <FeaturesSection t={t} />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border/50">
        <p className="text-muted-foreground font-inter text-sm">{t.footer}</p>
      </footer>
    </div>
  );
}