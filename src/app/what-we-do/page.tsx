import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight, BookOpen, Landmark, Users, ScrollText, Archive, GraduationCap } from "lucide-react";

export const metadata = {
  title: "Areas of Work | Darshak Itihas Nidhi",
  description:
    "DIN’s work in historical research, documentation, publication, education and academic programmes.",
};

const AREAS = [
  {
    id: "research",
    icon: <Landmark className="w-6 h-6" />,
    category: "Historical Research",
    title: "Gujarat, Ports and the Indian Ocean",
    text: "DIN’s research interest centres on Gujarat’s maritime history and on the relationships between Gujarat and the wider Indian Ocean World.",
    points: [
      "Trade routes, merchants and port administrations",
      "Shipbuilding, seafarers and navigation",
      "Port towns, coastal communities and urban development",
      "Architecture, archaeology and cultural exchange",
    ],
  },
  {
    id: "documentation",
    icon: <Archive className="w-6 h-6" />,
    category: "Documentation",
    title: "Documenting Historical and Academic Activity",
    text: "DIN documents conference themes, exhibitions, symposium programmes and selected historical publications.",
    points: [
      "Conference programmes and proceedings",
      "Exhibition material",
      "Publication records",
      "Institutional correspondence and documentary references",
    ],
  },
  {
    id: "publications",
    icon: <BookOpen className="w-6 h-6" />,
    category: "Publications",
    title: "Sharing Historical Knowledge",
    text: "DIN publishes and presents historically significant work arising from conferences and research. Publications remain the principal source for confirming titles and bibliographic details.",
    points: [
      "Gujarat and the Sea",
      "Bhagwanlal Indraji: The First Indian Archaeologist",
      "Other titles listed in DIN’s official publications record",
    ],
  },
  {
    id: "education",
    icon: <GraduationCap className="w-6 h-6" />,
    category: "Education",
    title: "Public Understanding of History",
    text: "DIN’s founding objectives include creating understanding of history in society, through accessible accounts of research and public-facing programmes.",
    points: [
      "Public introduction to Gujarat’s maritime history",
      "Historical contexts for exhibitions and study",
      "Academic resources for students and researchers",
      "Public engagement through future educational programmes",
    ],
  },
  {
    id: "programmes",
    icon: <Users className="w-6 h-6" />,
    category: "Academic Programmes",
    title: "Conferences and Symposia",
    text: "DIN has organised or announced international and interdisciplinary academic programmes concerning Gujarat and maritime history.",
    points: [
      "Gujarat and the Sea, Mandvi, 2010",
      "Port Towns of Gujarat, Surat, 2012",
      "Later programmes require individual verification before publication",
    ],
  },
];

export default function WhatWeDoPage() {
  return (
    <div className="py-10 sm:py-16 bg-canvas transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          category="Institutional Activities"
          title="Areas of Work"
          subtitle="DIN connects historical research, documentation, publications and public understanding of Gujarat’s history."
        />

        <div className="space-y-4 sm:space-y-7">
          {AREAS.map((area, index) => (
            <section
              key={area.id}
              id={area.id}
              className="p-5 sm:p-8 rounded-xl bg-surface border border-border"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
                <div>
                  <div className="w-11 h-11 rounded-md bg-canvas border border-border flex items-center justify-center text-accent">
                    {area.icon}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold mt-4">
                    {area.category}
                  </div>
                  <div className="font-mono text-xs text-text-secondary mt-2">
                    SECTION {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-text-primary">
                    {area.title}
                  </h2>
                  <p className="text-sm text-text-secondary leading-relaxed mt-3">
                    {area.text}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {area.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-text-secondary p-3 rounded-md bg-canvas border border-border"
                      >
                        <ScrollText className="w-3.5 h-3.5 text-accent-gold shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section         className="mt-8 sm:mt-12 p-5 sm:p-8 rounded-2xl bg-surface/70 border border-border">
          <div className="max-w-3xl">
            <div className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
              Ongoing and Future Work
            </div>
            <h2 className="font-serif text-2xl font-bold text-text-primary mt-2">
              Distinguishing established activity from proposed initiatives
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            <div className="p-5 rounded-lg bg-canvas border border-border">
              <h3 className="font-serif text-base font-bold text-text-primary">Documented areas</h3>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">
                Historical research, symposia, exhibitions and publication activity form the documented basis of DIN’s work.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-canvas border border-border">
              <h3 className="font-serif text-base font-bold text-text-primary">Proposed or future initiatives</h3>
              <p className="text-sm text-text-secondary leading-relaxed mt-2">
                Further digital archives, educational programmes, research projects and formal partnerships should be
                described as proposals until documentation confirms them.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 mt-6 px-4 sm:px-5 py-3 rounded-md bg-accent text-white font-serif text-xs font-bold text-center"
          >
            Discuss a Historical or Academic Enquiry
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
