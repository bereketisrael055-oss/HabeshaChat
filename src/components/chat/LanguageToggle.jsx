import React from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export default function LanguageToggle({ lang, setLang }) {
  return (
    <Button
      variant="ghost"
      onClick={() => setLang(lang === "en" ? "am" : "en")}
      className="rounded-full hover:bg-primary/10 transition-all duration-300 gap-2 font-inter font-medium"
    >
      <Globe className="h-4 w-4" />
      {lang === "en" ? "አማርኛ" : "English"}
    </Button>
  );
}