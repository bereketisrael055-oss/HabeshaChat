import React from "react";
import { motion } from "framer-motion";
import { MousePointerClick, UserCheck, Shuffle } from "lucide-react";

export default function HowItWorks({ t }) {
  const steps = [
    { icon: MousePointerClick, title: t.step1Title, desc: t.step1Desc, num: "01" },
    { icon: UserCheck, title: t.step2Title, desc: t.step2Desc, num: "02" },
    { icon: Shuffle, title: t.step3Title, desc: t.step3Desc, num: "03" },
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-inter font-extrabold text-center mb-16"
        >
          {t.howItWorks}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-inter font-bold w-7 h-7 rounded-full flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <h3 className="text-xl font-inter font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground font-inter font-light leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}