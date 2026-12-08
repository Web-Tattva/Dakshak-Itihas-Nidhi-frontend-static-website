import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Building2, Scale, Users } from "lucide-react";

export const metadata = {
  title: "Trustees and Institutional Governance | Darshak Itihas Nidhi",
  description:
    "Institutional governance information for Darshak Itihas Nidhi.",
};

export default function TrusteesPage() {
  return (
    <div className="py-10 sm:py-16 bg-canvas transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          category="Institutional Governance"
          title="Trustees and Institutional Leadership"
          subtitle="Governance information will be published when DIN provides verified trustee names, appointments and statutory details."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <article className="p-5 sm:p-6 rounded-xl bg-surface border border-border">
            <Users className="w-5 h-5 text-accent-gold" />
            <h2 className="font-serif text-xl font-bold text-text-primary mt-4">Trustees</h2>
            <p className="text-sm text-text-secondary leading-relaxed mt-2">
              A public register of trustees, dates of appointment and areas of responsibility has not been supplied.
              Trustee profiles should not be published without official confirmation.
            </p>
          </article>
          <article className="p-5 sm:p-6 rounded-xl bg-surface border border-border">
            <Building2 className="w-5 h-5 text-accent-gold" />
            <h2 className="font-serif text-xl font-bold text-text-primary mt-4">Institutional Origin</h2>
            <p className="text-sm text-text-secondary leading-relaxed mt-2">
              The Foundation was inspired by the late Manubhai Pancholi “Darshak”. Its stated founding purposes
              were to promote Gujarat’s history and to create understanding of history in society.
            </p>
          </article>
          <article className="p-5 sm:p-6 rounded-xl bg-surface border border-border">
            <Scale className="w-5 h-5 text-accent-gold" />
            <h2 className="font-serif text-xl font-bold text-text-primary mt-4">Statutory Information</h2>
            <p className="text-sm text-text-secondary leading-relaxed mt-2">
              The available source material identifies DIN as a not-for-profit organisation but does not provide
              a registration number, registration authority, governing deed or audited reports.
            </p>
          </article>
        </div>

        <section className="p-5 sm:p-8 lg:p-10 rounded-2xl bg-surface/70 border border-border">
          <div className="max-w-3xl">
            <div className="font-mono text-[10px] uppercase tracking-wider text-accent font-bold">
              Governance Record
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-primary mt-2">
              Information awaiting institutional verification
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            {[
              ["Legal status", "Trust, society or foundation structure"],
              ["Registration", "Registration authority and number"],
              ["Board", "Names, appointments and terms of office"],
              ["Policy", "Governance, financial and publication policies"],
              ["Leadership", "Official office-bearers and committees"],
              ["Reporting", "Annual reports or audited accounts"],
            ].map(([label, description]) => (
              <div key={label} className="p-5 rounded-lg bg-canvas border border-border">
                <div className="font-mono text-[10px] text-accent font-bold uppercase">{label}</div>
                <p className="text-sm text-text-secondary mt-1">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
