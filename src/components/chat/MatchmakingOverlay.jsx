import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import Logo from "./Logo";

export default function MatchmakingOverlay({ status, t }) {
  if (status === "connected") return null;

  const messages = {
    searching: t.searching,
    connecting: t.connecting,
    disconnected: t.disconnected,
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-20 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <Logo size="lg" />
        </motion.div>

        {/* Ripple animation */}
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ripple" />
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ripple" style={{ animationDelay: "0.5s" }} />
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ripple" style={{ animationDelay: "1s" }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-inter font-semibold text-foreground mb-2"
        >
          {messages[status] || t.waitingMessage}
        </motion.p>
        <p className="text-muted-foreground font-inter text-sm">{t.waitingMessage}</p>
      </motion.div>
    </AnimatePresence>
  );
}