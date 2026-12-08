import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MapPin, Mail, Phone, Printer, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Contact | Darshak Itihas Nidhi",
  description:
    "Historical contact information and institutional enquiry details for Darshak Itihas Nidhi.",
};

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-16 bg-canvas transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          category="Institutional Contact"
          title="Contact DIN"
          subtitle="Use this information for general research, publication and academic enquiries. The details below are from the existing institutional record and should be confirmed before reliance."
        />

        <div className="p-5 sm:p-8 lg:p-10 rounded-2xl bg-surface border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 sm:p-6 rounded-xl bg-canvas border border-border">
              <MapPin className="w-5 h-5 text-accent" />
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-secondary mt-4">
                Historical Postal Address
              </div>
              <address className="not-italic text-sm text-text-primary font-medium leading-relaxed mt-2">
                Darshak Itihas Nidhi<br />
                10, Dhanushya Society<br />
                Sama Road<br />
                Vadodara 390008<br />
                Gujarat, INDIA
              </address>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-canvas border border-border">
              <Mail className="w-5 h-5 text-accent" />
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-secondary mt-4">
                Historical Email Address
              </div>
              <a
                href="mailto:dingujaratsea@gmail.com"
                className="text-sm text-accent font-bold hover:underline mt-2 block break-all"
              >
                dingujaratsea@gmail.com
              </a>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-canvas border border-border">
              <Phone className="w-5 h-5 text-accent" />
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-secondary mt-4">
                Historical Telephone
              </div>
              <a href="tel:+912652791499" className="text-sm text-text-primary font-mono mt-2 block">
                +91 (0)265 2791499
              </a>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-canvas border border-border">
              <Printer className="w-5 h-5 text-accent" />
              <div className="font-mono text-[10px] uppercase tracking-wider text-text-secondary mt-4">
                Historical Fax
              </div>
              <div className="text-sm text-text-primary font-mono mt-2">
                +91 (0)265 278 1060
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 sm:p-5 rounded-xl border border-border bg-canvas/70 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-accent-gold shrink-0" />
            <div className="text-xs text-text-secondary leading-relaxed">
              <strong className="text-text-primary">Verification note:</strong> The address, telephone, fax and email
              above are documented in DIN’s existing institutional record. Their present availability and official status
              should be confirmed before an in-person or formal enquiry.
            </div>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-serif text-xl font-bold text-text-primary border-b border-border pb-3">
            Enquiry Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            {[
              ["Historical Research", "Enquiries concerning Gujarat, maritime history, ports and scholarly references."],
              ["Publications", "Enquiries concerning publication records, availability and bibliographic information."],
              ["Academic Programme", "Enquiries concerning conferences, symposia, lectures and collaborative programmes."],
            ].map(([title, text]) => (
              <div key={title} className="p-5 rounded-xl bg-surface border border-border">
                <h3 className="font-serif text-base font-bold text-text-primary">{title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mt-2">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
