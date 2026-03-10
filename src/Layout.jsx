import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import Logo from "./components/chat/Logo";
import ThemeToggle from "./components/chat/ThemeToggle";
import LanguageToggle from "./components/chat/LanguageToggle";

export default function Layout({ children, currentPageName }) {
  const [lang, setLang] = useState(() => localStorage.getItem("habesha-lang") || "en");

  const handleLangChange = (newLang) => {
    setLang(newLang);
    localStorage.setItem("habesha-lang", newLang);
    window.location.reload();
  };

  // Hide nav on video chat page for full immersion
  if (currentPageName === "VideoChat") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to={createPageUrl("Home")} className="hover:opacity-80 transition-opacity">
            <Logo size="sm" />
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle lang={lang} setLang={handleLangChange} />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Page content with top padding for fixed nav */}
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}