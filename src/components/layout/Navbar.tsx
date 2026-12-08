"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/navigation";
import { ArchivalEmblem } from "../ui/ArchivalEmblem";
import { MobileNav } from "./MobileNav";
import { Menu } from "lucide-react";

export function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  const isHomePage = pathname === "/";
  // On subpages, the compact brand logo is permanently visible from top; on home page it morphs when sticky
  const showBrandLogo = isSticky || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 90) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isSticky || !isHomePage
            ? "bg-canvas shadow-parchment border-b border-border py-2.5"
            : "bg-surface border-b border-border py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left Brand Logo & Title */}
          <div
            className={`flex items-center overflow-hidden transition-all duration-500 ease-out ${
              showBrandLogo
                ? "max-w-[calc(100%-3.25rem)] sm:max-w-[340px] opacity-100 translate-x-0 pr-2 sm:pr-4 border-r border-border/60"
                : "max-w-0 opacity-0 -translate-x-6 pointer-events-none pr-0 border-r-0"
            }`}
          >
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2 sm:gap-2.5 group whitespace-nowrap py-1"
            >
              <ArchivalEmblem size={30} />
              <div className="flex min-w-0 flex-col">
                <span className="font-serif text-xs sm:text-base font-bold text-accent tracking-normal sm:tracking-wide group-hover:text-accent-gold transition-colors">
                  DARSHAK ITIHAS NIDHI
                </span>
                <span className="hidden sm:block font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                  Foundation for Studies in History
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-2 xl:gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-xs xl:text-sm font-medium font-sans tracking-institutional transition-all duration-200 group rounded-sm ${
                    isActive
                      ? "text-accent font-semibold"
                      : "text-text-primary/90 hover:text-accent hover:bg-surface/60"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  
                  {/* Subtle active / hover bottom line indicator */}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-4 right-4 h-[2px] bg-accent rounded-full animate-fadeIn" />
                  )}
                  <span className="absolute bottom-0.5 left-4 right-4 h-[1px] bg-accent-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden min-h-11 min-w-11 shrink-0 p-2.5 rounded-md border border-border bg-surface text-text-primary hover:text-accent hover:border-accent-gold transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

        </div>

      </nav>

      {/* Slide-out Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activePath={pathname}
      />
    </>
  );
}
