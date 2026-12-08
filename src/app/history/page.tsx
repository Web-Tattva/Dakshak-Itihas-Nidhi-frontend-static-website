import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight, BookOpen, Landmark, Compass } from "lucide-react";

export const metadata = {
  title: "History and Founding Vision | Darshak Itihas Nidhi",
  description:
    "The founding inspiration, objectives and historical purpose of Darshak Itihas Nidhi.",
};

const TIMELINE = [
  {
    year: "2010",
    title: "Gujarat and the Sea",
    text: "DIN organised a three-day international symposium in Mandvi, Kachchh, on 1–3 October 2010. DIN’s account describes multidisciplinary panels on Gujarat’s maritime history and the Indian Ocean World.",
  },
  {
    year: "2011",
    title: "Gujarat and the Sea",
    text: "The symposium proceedings, edited by Lotika Varadarajan, were published as Gujarat and the Sea.",
  },
  {
    year: "2012",
    title: "Port Towns of Gujarat",
    text: "DIN announced a symposium in Surat on 14–16 December 2012 to examine the role of Gujarat’s ports and sea towns in economy, society and polity.",
  },
];

export default function HistoryPage() {
  return (
    <div className="py-10 sm:py-16 bg-canvas transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <SectionHeader
          category="Institutional Heritage"
          title="History and Founding Vision"
          subtitle="The inspiration and objectives behind Darshak Itihas Nidhi."
        />

        <section className="mb-8 sm:mb-12 p-5 sm:p-8 lg:p-12 rounded-xl bg-surface border border-border shadow-sm">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider mb-3">
            <Landmark className="w-4 h-4 text-accent-gold" />
            <span>Founding Inspiration</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary mb-5">
            Manubhai Pancholi “Darshak”
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            <p>
              The late Manubhai Pancholi ‘Darshak’ was the inspiration behind the founding of Darshak Itihas Nidhi.
              He was an educationist and littérateur whose knowledge and understanding of history was deep.
            </p>
            <p>
              Darshak wrote several historical novels, including <em>Socrates</em>, which inspired three generations of Gujarati readers.
              He was also working on <em>Lincoln</em> and had made plans to write on the urban civilisations of Rome and Greece.
            </p>
          </div>
        </section>

        <section className="mb-8 sm:mb-12 p-5 sm:p-8 lg:p-12 rounded-xl bg-surface/70 border border-border">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider mb-3">
            <Compass className="w-4 h-4 text-accent-gold" />
            <span>The Founding Objectives</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary mb-5">
            Two purposes for the Foundation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-lg bg-canvas border border-border">
              <span className="font-mono text-[10px] text-accent font-bold">OBJECTIVE 01</span>
              <h3 className="font-serif text-lg font-bold text-text-primary mt-2">
                Promote studies of Gujarat’s history
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">
                DIN was established to encourage study of the region’s history across economic, social, cultural,
                maritime and archaeological fields.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-canvas border border-border">
              <span className="font-mono text-[10px] text-accent font-bold">OBJECTIVE 02</span>
              <h3 className="font-serif text-lg font-bold text-text-primary mt-2">
                Create understanding of history in society
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">
                The Foundation also sought to make historical knowledge useful to readers and to build a platform
                for historians, scholars and public audiences.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4 text-accent-gold" />
              <span>Documented Institutional Activity</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary">
              A concise historical record
            </h2>
          </div>
          <div className="relative border-l border-border ml-2 sm:ml-8 space-y-4 sm:space-y-6">
            {TIMELINE.map((item) => (
              <article key={`${item.year}-${item.title}`} className="relative pl-6 sm:pl-12">
                <span className="absolute -left-[5px] top-8 w-[9px] h-[9px] rounded-full bg-accent-gold" />
                <div className="p-4 sm:p-6 rounded-xl bg-surface border border-border">
                  <div className="font-mono text-xs text-accent font-bold mb-2">{item.year}</div>
                  <h3 className="font-serif text-xl font-bold text-text-primary">{item.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed mt-2">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="p-8 sm:p-10 rounded-2xl bg-surface border border-border text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary">
            Purpose today
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-3xl mx-auto leading-relaxed mt-4">
            DIN’s present work is organised around the study of Gujarat’s history, particularly maritime heritage,
            port towns and the Indian Ocean World, through research, conferences, documentation and publications.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mt-7">
            <Link
              href="/what-we-do"
              className="inline-flex min-h-11 items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-accent text-white font-serif text-xs font-bold"
            >
              Explore Areas of Work
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md border border-border bg-canvas text-text-primary font-serif text-xs font-bold"
            >
              Contact DIN
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
