"use client";

import projects from '../../data/projects.json';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';
        
export default function Projects() {
  return (
    <section className="mx-auto w-full max-w-5xl">
      <h1 className="mb-7 text-3xl font-semibold text-[#17231d]">Selected projects</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="flex min-h-52 flex-col rounded-lg border border-[#d9ded6] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold text-[#17231d]">{project.title}</h2>
              <Button icon="pi pi-external-link" text rounded aria-label={`Open ${project.title} repository`} onClick={() => window.open(project.repo, "_blank", "noopener,noreferrer")} />
            </div>
            <p className="mt-3 flex-1 whitespace-pre-line text-sm leading-6 text-[#59645c]">{project.description.split("\n\n")[0]}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((technology) => <Tag key={technology} value={technology} className="portfolio-project-tag" />)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
