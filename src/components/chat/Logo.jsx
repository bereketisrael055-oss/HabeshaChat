import React from "react";

export default function Logo({ size = "md" }) {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-20 w-20",
    xl: "h-32 w-32"
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl"
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizes[size]} relative flex items-center justify-center`}>
        <span className={`${size === 'xl' ? 'text-6xl' : size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-3xl' : 'text-xl'}`}>
          🐵
        </span>
        <span className="absolute -top-1 -right-1 text-xs">🇪🇹</span>
      </div>
      <span className={`${textSizes[size]} font-inter font-extrabold tracking-tight`}>
        <span className="text-foreground">Habesha</span>
        <span className="text-primary">Chat</span>
      </span>
    </div>
  );
}