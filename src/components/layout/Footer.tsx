import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer
      className="border-t border-cream-400 bg-cream-200 py-12 mt-32"
      role="contentinfo"
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <p className="text-[13px] font-semibold tracking-widest uppercase text-brown-900 mb-1">
              {profile.name}
            </p>
            <p className="text-[11px] tracking-[0.15em] uppercase text-brown-600">
              {profile.role}
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer navigation">
            {[
              { label: "About", href: "/about" },
              { label: "Projects", href: "/projects" },
              { label: "AI Lab", href: "/lab" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-widests uppercase text-brown-600 hover:text-brown-900 transition-colors focus-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brown-600 hover:text-brown-900 transition-colors p-1 focus-ring"
              aria-label="GitHub profile"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brown-600 hover:text-brown-900 transition-colors p-1 focus-ring"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-brown-600 hover:text-brown-900 transition-colors p-1 focus-ring"
              aria-label="Send email"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-cream-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-[11px] text-brown-600">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-brown-600">
            Generative AI Developer · Mohali, India
          </p>
        </div>
      </div>
    </footer>
  );
}
