"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Home, User, Briefcase, FlaskConical, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home",      href: "/",                icon: Home          },
  { label: "About",     href: "/about",            icon: User          },
  { label: "Projects",  href: "/projects",         icon: Briefcase     },
  { label: "AI Lab",    href: "/lab",              icon: FlaskConical  },
  { label: "Contact",   href: "/contact",          icon: Mail          },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return pathname === href.split("#")[0];
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* ── Top bar (all screen sizes) ── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream-100/90 backdrop-blur-md border-b border-cream-400/60 py-3"
            : "bg-transparent py-5"
        )}
        role="banner"
      >
        <div className="container-main flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col focus-ring"
            aria-label="Priyanshu Shukla — Home"
          >
            <span className="text-[13px] font-semibold tracking-widest uppercase text-brown-900">
              {profile.name}
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-brown-600 hidden sm:block">
              {profile.role}
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[12px] tracking-widest uppercase font-medium transition-colors duration-200 focus-ring py-1",
                  isActive(link.href)
                    ? "text-brown-900"
                    : "text-brown-600 hover:text-brown-900"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold-600"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            {/* Education link — desktop only */}
            <Link
              href="/about#education"
              className={cn(
                "relative text-[12px] tracking-widest uppercase font-medium transition-colors duration-200 focus-ring py-1",
                pathname === "/about" ? "text-brown-900" : "text-brown-600 hover:text-brown-900"
              )}
            >
              Education
            </Link>
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 px-4 py-2 text-[11px] tracking-widest uppercase font-medium border border-brown-900 text-brown-900 hover:bg-brown-900 hover:text-cream-100 transition-all duration-200 focus-ring"
              aria-label="Download CV PDF"
            >
              <Download size={12} aria-hidden="true" />
              CV
            </a>
          </nav>

          {/* CV button on tablet (md–lg) */}
          <a
            href={profile.resumeUrl}
            download
            className="hidden md:flex lg:hidden items-center gap-2 px-3 py-1.5 text-[11px] tracking-widest uppercase font-medium border border-brown-900 text-brown-900 hover:bg-brown-900 hover:text-cream-100 transition-all duration-200 focus-ring"
            aria-label="Download CV PDF"
          >
            <Download size={11} aria-hidden="true" />
            CV
          </a>
        </div>
      </header>

      {/* ── Bottom nav bar — mobile only (< md) ── */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-cream-400 pb-safe"
        style={{ background: "rgba(251,248,242,0.97)", backdropFilter: "blur(12px)" }}
        aria-label="Mobile navigation"
      >
        <div className="flex items-stretch h-16">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-ring",
                  active ? "text-brown-900" : "text-brown-600"
                )}
                aria-label={link.label}
                aria-current={active ? "page" : undefined}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.2 : 1.6}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "text-[9px] tracking-wider uppercase font-medium",
                    active ? "text-gold-600" : "text-brown-600"
                  )}
                >
                  {link.label}
                </span>
                {active && (
                  <motion.span
                    layoutId="mobile-nav-dot"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gold-600 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
