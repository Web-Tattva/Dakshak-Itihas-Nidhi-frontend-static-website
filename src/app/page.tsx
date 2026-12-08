import React from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { AreasOfWork } from "@/components/home/AreasOfWork";
import { DinAtAGlance } from "@/components/home/DinAtAGlance";
import { ArchivalSpotlight } from "@/components/home/ArchivalSpotlight";
import Link from "next/link";
import { Compass, Scroll, Award, ArrowRight, ShieldCheck, Landmark } from "lucide-react";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section with GSAP timeline entrance */}
      <HeroBanner />

      {/* About DIN Institutional Overview & Founding Mandate */}
      <section className="py-10 sm:py-16 bg-surface/30 border-b border-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="p-5 sm:p-8 lg:p-12 rounded-xl bg-canvas border border-border shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-accent font-semibold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-accent-gold" />
                  <span>Institutional Purpose</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-snug">
                  A Foundation for the Study of Gujarat’s History
                </h2>

                <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
                  Darshak Itihas Nidhi (DIN) is a Gujarat-based, not-for-profit foundation for studies in history. Its work is inspired by Manubhai Pancholi ‘Darshak’ and is concerned with Gujarat’s history, especially its maritime heritage, port towns and place within the wider Indian Ocean World.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Scroll className="w-3.5 h-3.5 text-accent-gold" /> Historical Research
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-accent-gold" /> Academic Publications
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-accent-gold" /> Public Understanding
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 p-5 sm:p-6 rounded-lg bg-surface border border-border space-y-3">
                <h3 className="font-serif text-base font-bold text-accent">
                  Founding Objectives
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Darshak gave two objectives to the Foundation: to promote studies of Gujarat’s history and to create understanding of history in society.
                </p>
                <div className="pt-2 border-t border-border/80">
                  <Link
                    href="/history"
                    className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-accent hover:text-accent-gold transition-colors"
                  >
                    <span>Read Our Complete History</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Areas of Work Cards */}
      <AreasOfWork />

      {/* Institutional Numbers & Activity (Animated GSAP Counter) */}
      <DinAtAGlance />

      {/* Historical Archival Spotlight */}
      <ArchivalSpotlight />
    </div>
  );
}
