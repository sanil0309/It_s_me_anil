"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { inView, lid } from "@/animations/variants";
import { BrandIcon } from "@/components/icons/brand-icon";
import { ProjectArt } from "@/components/project-art";
import { SmartLink } from "@/components/ui/smart-link";
import { projects, type Project } from "@/data/content";
import { useTilt } from "@/hooks/use-tilt";
import { cx } from "@/lib/utils";

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const tilt = useTilt(5);
  return (
    <motion.li variants={lid} initial="hidden" whileInView="show" viewport={inView} style={{ transformPerspective: 1200, transformOrigin: "50% 100%" }} className={cx("group", wide ? "lg:col-span-7" : "lg:col-span-5")}>
      <article {...tilt} className="tilt glass relative flex h-full flex-col rounded-3xl">
        <div className="relative h-60 overflow-hidden rounded-t-3xl bg-[linear-gradient(160deg,#17245c,#0b1230)] sm:h-72">
          {project.image ? (
            <Image src={project.image} alt={`Screenshot of ${project.title}`} fill sizes="(min-width: 1024px) 40rem, 92vw" className="object-cover" />
          ) : (
            <ProjectArt id={project.id} />
          )}
        </div>
        <div className="tilt-glow pointer-events-none absolute inset-0 rounded-3xl" />
        <div className="relative flex flex-1 flex-col p-6 sm:p-8">
          <h3 className="text-2xl font-semibold leading-tight sm:text-[1.75rem]">{project.title}</h3>
          <p className="mt-3 max-w-prose text-lg text-mist">{project.description}</p>
          <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-lg bg-electric/20 px-3 py-1.5 font-medium">{tech}</li>
            ))}
            {project.stack.length === 0 && <li className="rounded-lg border border-dashed border-[#5468ae] px-3 py-1.5 text-mist">Technology stack to be added</li>}
          </ul>
          <div className="mt-auto flex flex-wrap gap-x-3 gap-y-4 pt-8">
            <SmartLink href={project.github} placeholder="Repository link not added yet" className="key" label={`${project.title} on GitHub`}>
              <BrandIcon name="github" size={19} />
              GitHub
            </SmartLink>
            <SmartLink href={project.demo} placeholder="Live demo link not added yet" className="key" label={`${project.title} live demo`}>
              <ExternalLink size={19} aria-hidden="true" />
              Live demo
            </SmartLink>
          </div>
        </div>
      </article>
    </motion.li>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <h2 className="heading">Projects</h2>
        <ul className="mt-10 grid gap-7 lg:grid-cols-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} wide={i % 4 === 0 || i % 4 === 3} />
          ))}
        </ul>
      </div>
    </section>
  );
}
