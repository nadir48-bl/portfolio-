"use client";

import Link from "next/link";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";

export function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 lg:py-24"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-16", inView ? "animate-fade-up" : "")}>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mb-8">
            Open to freelance and remote opportunities. Send me an email or
            connect on GitHub and LinkedIn.
          </p>
        </div>

        <div className={cn("grid gap-8 lg:grid-cols-2", inView ? "animate-fade-up" : "")}>
          {/* Contact card */}
          <div className="rounded-xl border border-border bg-card p-8 lg:p-10 shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Say hello</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-0.5 rounded-lg border border-border bg-secondary p-3 text-muted-foreground shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-primary hover:underline"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 rounded-lg border border-border bg-secondary p-3 text-muted-foreground shrink-0">
                  <Github className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">GitHub</p>
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    github.com/{site.github}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 rounded-lg border border-border bg-secondary p-3 text-muted-foreground shrink-0">
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">LinkedIn</p>
                  {site.linkedin.includes("YOUR_LINKEDIN") || !site.linkedin ? (
                    <span className="text-muted-foreground">
                      Add your LinkedIn URL in data/site.ts
                    </span>
                  ) : (
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      linkedin.com/in
                    </a>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* CTA card */}
          <div className={cn("rounded-xl border border-border bg-primary p-8 lg:p-10 shadow-sm", inView ? "animate-fade-up" : "")}>
            <h3 className="text-lg font-semibold text-primary-foreground mb-6">
              Available for new projects
            </h3>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed">
              Let's build your next web platform, desktop tool, or GIS/mapping
              application.
            </p>
            <Link
              href={`mailto:${site.email}?subject=Portfolio%20inquiry&body=Hi%20${encodeURIComponent(site.name)}%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.`}
              className="inline-flex items-center justify-center w-full lg:w-auto rounded-lg bg-primary-foreground text-primary px-8 py-3 text-sm font-medium shadow hover:bg-primary-foreground/90 transition-colors"
            >
              Send Email <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
