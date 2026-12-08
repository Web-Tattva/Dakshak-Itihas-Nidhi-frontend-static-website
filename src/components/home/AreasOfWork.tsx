"use client";

import React from "react";
import Link from "next/link";
import { SectionHeader } from "../ui/SectionHeader";
import {
  FileSearch,
  BookMarked,
  Presentation,
  Archive,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const AREAS = [
  {
    icon: <FileSearch className="w-6 h-6" />,
    title: "Research & Documentation",
    description:
      "Studying Gujarat’s maritime and port history, trade networks, urban development and wider Indian Ocean connections.",
    href: "/what-we-do#research",
    metric: "Historical research",
  },
  {
    icon: <BookMarked className="w-6 h-6" />,
    title: "Historical Publications",
    description:
      "Publishing and presenting historically significant work, including selected papers and proceedings from academic symposia.",
    href: "/what-we-do#publications",
    metric: "Publications",
  },
  {
    icon: <Presentation className="w-6 h-6" />,
    title: "Academic Programmes & Colloquia",
    description:
      "Bringing together historians and scholars across disciplines to examine Gujarat’s history and maritime relationships.",
    href: "/what-we-do#conferences",
    metric: "Academic programmes",
  },
  {
    icon: <Archive className="w-6 h-6" />,
    title: "Archives / Preservation",
    description:
      "Recording and interpreting conference, exhibition and publication material while maintaining clear documentary records.",
    href: "/what-we-do#preservation",
    metric: "Documentation",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Education & Outreach",
    description:
      "Encouraging wider understanding of Gujarat’s history through public-facing knowledge, exhibitions and educational engagement.",
    href: "/what-we-do#outreach",
    metric: "Public learning",
  },
];

export function AreasOfWork() {
  return (
    <section className="py-12 sm:py-20 bg-canvas border-b border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          category="Scholarly Mandate"
          title="Our Areas of Work"
          subtitle="DIN brings historical research, documentation, publication and public learning together through connected academic activities."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AREAS.map((area, index) => (
            <div
              key={area.title}
              className={`group p-5 sm:p-6 rounded-lg bg-surface border border-border hover:border-accent-gold transition-all duration-300 shadow-sm hover:shadow-parchment flex flex-col justify-between ${
                index === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-md bg-canvas border border-border flex items-center justify-center text-accent group-hover:text-accent-gold group-hover:border-accent-gold/40 transition-colors">
                    {area.icon}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {area.title}
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                  {area.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="font-mono text-[11px] text-accent font-semibold">
                  {area.metric}
                </span>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-1 text-xs font-serif font-bold text-accent group-hover:text-accent-gold transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
