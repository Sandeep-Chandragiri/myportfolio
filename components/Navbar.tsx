"use client";

import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  resumeAvailable: boolean;
}

export function Navbar({ resumeAvailable }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? "border-b border-white/10 bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        >
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-foreground"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-accent/40 bg-accent/10 font-mono text-xs font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-background"
            >
              {portfolioData.profile.monogram}
            </span>
            <span>{portfolioData.profile.wordmark}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/6 text-accent"
                        : "text-muted hover:bg-white/4 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            {resumeAvailable ? (
              <a
                href={portfolioData.profile.resume.path}
                download={portfolioData.profile.resume.downloadFilename}
                className="hidden min-h-10 items-center gap-1.5 rounded-lg border border-white/12 bg-surface px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/45 hover:text-accent md:inline-flex"
              >
                <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : null}

            <a
              href="#contact"
              className="hidden min-h-10 items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background transition-transform duration-150 hover:brightness-105 active:scale-[0.98] md:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-surface text-foreground transition-colors hover:border-white/25 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 bg-background/95 px-4 pt-2 pb-5 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-accent/10 text-accent"
                          : "text-muted hover:bg-white/5 hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              {resumeAvailable ? (
                <a
                  href={portfolioData.profile.resume.path}
                  download={portfolioData.profile.resume.downloadFilename}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-surface px-4 py-2.5 text-sm font-medium text-foreground"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : null}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-background"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
