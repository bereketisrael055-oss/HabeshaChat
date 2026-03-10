import React from "react";
import { motion } from "framer-motion";
import { Video, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

export default function HeroSection({ t, onStart }) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex justify-center mb-8">
            <Logo size="xl" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-inter font-extrabold leading-tight tracking-tight mb-6">
            {t.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-inter font-light max-w-xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Main CTA Button */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse-slow" />
            <Button
              onClick={onStart}
              size="lg"
              className="relative bg-primary hover:bg-primary/90 text-primary-foreground font-inter font-bold text-xl px-12 py-8 rounded-full shadow-2xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300 gap-3"
            >
              <Video className="h-6 w-6" />
              {t.startChat}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Online count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </div>
            <Users className="h-4 w-4" />
            <span className="font-inter text-sm font-medium">
              {Math.floor(Math.random() * 200 + 150)} {t.onlineNow}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}