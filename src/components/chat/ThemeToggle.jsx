import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("habesha-theme") === "dark";
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("habesha-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("habesha-theme", "light");
    }
  }, [dark]);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setDark(!dark)}
      className="rounded-full hover:bg-primary/10 transition-all duration-300"
    >
      {dark ? (
        <Sun className="h-5 w-5 text-primary transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="h-5 w-5 text-foreground transition-transform duration-300 rotate-0" />
      )}
    </Button>
  );
}