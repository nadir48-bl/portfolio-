"use client";

import Link from "next/link";
import { Mail, Github, Linkedin } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-background/50 bg-background py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="leading-none">
            © {new Date().getFullYear()} {site.name}. Built with Next.js +
            Tailwind CSS.
          </p>
          <nav className="flex items-center gap-6">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-1 hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              GitHub
            </a>
            {!site.linkedin.includes("YOUR_LINKEDIN") && (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}
