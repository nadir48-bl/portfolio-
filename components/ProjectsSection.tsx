"use client";

import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-24 border-t border-background/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            All repositories are private. Each card links to my GitHub profile —
            reach out for access or a case-study walkthrough.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
