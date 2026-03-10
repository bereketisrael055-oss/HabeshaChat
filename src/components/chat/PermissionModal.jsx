import React from "react";
import { motion } from "framer-motion";
import { Camera, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PermissionModal({ t, onGrant }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-border/50 text-center"
      >
        <div className="flex justify-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Camera className="h-8 w-8 text-primary" />
          </div>
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Mic className="h-8 w-8 text-primary" />
          </div>
        </div>

        <h2 className="text-2xl font-inter font-extrabold mb-3">{t.permissionNeeded}</h2>
        <p className="text-muted-foreground font-inter mb-8 leading-relaxed">{t.permissionDesc}</p>

        <Button
          onClick={onGrant}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-inter font-bold text-lg py-6 rounded-2xl shadow-xl shadow-primary/20"
        >
          {t.grantAccess}
        </Button>
      </motion.div>
    </motion.div>
  );
}