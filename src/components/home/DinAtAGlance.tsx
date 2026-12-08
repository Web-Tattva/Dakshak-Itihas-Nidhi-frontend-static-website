"use client";

import React from "react";
import { SectionHeader } from "../ui/SectionHeader";
import { Landmark, BookOpen, Users, Globe } from "lucide-react";

const PRINCIPLES = [
  {
    icon: <Landmark className="w-5 h-5" />,
    label: "Gujarat’s Historical Setting",
    description: "Study Gujarat in relation to its region, society and historical environment.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    label: "Maritime and Indian Ocean Context",
    description: "Understand Gujarat through trade, ports, navigation and overseas cultural exchange.",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    label: "Primary Historical Knowledge",
    description: "Bring historical documents and scholarly research into considered academic discussion.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    label: "Public Understanding",
    description: "Create wider access to historical knowledge through publications and programmes.",
  },
];

export function DinAtAGlance() {
  return (
    <section className="py-12 sm:py-18 bg-surface/50 border-b border-border transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          category="Institutional Approach"
          title="How DIN Understands History"
          subtitle="The Foundation approaches history as an interconnected study of place, society, culture and ideas."
        />

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PRINCIPLES.map((item) => (
            <div
              key={item.label}
              className="p-6 rounded-lg bg-canvas border border-border text-center flex flex-col items-center justify-between hover:border-accent-gold transition-all duration-300 shadow-sm group"
            >
              <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-accent group-hover:text-accent-gold transition-colors mb-4">
                {item.icon}
              </div>
              <h4 className="font-serif text-sm font-bold text-text-primary mb-2">
                {item.label}
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                {item.description}
              </p>
              <div className="w-12 h-px bg-border group-hover:bg-accent-gold/60 mt-4 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
