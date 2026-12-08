"use client";

import React from "react";
import Link from "next/link";
import { SectionHeader } from "../ui/SectionHeader";
import { BookOpen, ArrowRight } from "lucide-react";

export function ArchivalSpotlight() {
  return (
    <section className="py-12 sm:py-20 bg-canvas transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          category="Selected Publications"
          title="Knowledge from Conferences"
          subtitle="DIN’s publications make selected research, symposium papers and historical subjects available to readers and scholars."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="p-5 sm:p-8 rounded-2xl bg-surface border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-md bg-canvas border border-border flex items-center justify-center text-accent">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                2011 · Symposium Proceedings
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-text-primary">
              Gujarat and the Sea
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mt-3">
              Selected papers from the three-day international symposium held in Mandvi, Kachchh, on 1–3 October 2010.
              Edited by Lotika Varadarajan, the volume includes contributions on Gujarat’s maritime history and the Indian Ocean World.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded bg-canvas border border-border">
                <dt className="text-text-secondary">ISBN</dt>
                <dd className="font-mono mt-1 text-text-primary">978-81-922639-0-8</dd>
              </div>
              <div className="p-3 rounded bg-canvas border border-border">
                <dt className="text-text-secondary">Length</dt>
                <dd className="font-mono mt-1 text-text-primary">652 pages</dd>
              </div>
            </dl>
          </article>

          <article className="p-5 sm:p-8 rounded-2xl bg-surface border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-md bg-canvas border border-border flex items-center justify-center text-accent">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
                2012 · Historical Biography
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-text-primary">
              Bhagwanlal Indraji: The First Indian Archaeologist
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mt-3">
              A multidisciplinary study by Virchand Dharamsey, with a foreword by Senake Bandaranayake and an afterword
              by Douglas E. Haynes.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded bg-canvas border border-border">
                <dt className="text-text-secondary">ISBN</dt>
                <dd className="font-mono mt-1 text-text-primary">978-81-922639-2-2</dd>
              </div>
              <div className="p-3 rounded bg-canvas border border-border">
                <dt className="text-text-secondary">Length</dt>
                <dd className="font-mono mt-1 text-text-primary">504 pages</dd>
              </div>
            </dl>
          </article>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/what-we-do#publications"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border bg-surface text-xs font-serif font-bold text-accent hover:border-accent-gold transition-colors"
          >
            Explore Publications and Historical Work
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
