import React from "react";
import { motion } from "framer-motion";
import { Video, Zap, Shield } from "lucide-react";

export default function FeaturesSection({ t }) {
  const features = [
    { icon: Video, title: t.feat1Title, desc: t.feat1Desc, color: "bg-blue-500/10 text-blue-500" },
    { icon: Zap, title: t.feat2Title, desc: t.feat2Desc, color: "bg-primary/10 text-primary" },
    { icon: Shield, title: t.feat3Title, desc: t.feat3Desc, color: "bg-green-500/10 text-green-500" },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-inter font-extrabold text-center mb-16"
        >
          {t.features}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feat.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feat.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-inter font-bold mb-3">{feat.title}</h3>
              <p className="text-muted-foreground font-inter font-light leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}