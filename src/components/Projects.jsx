import React, { useEffect, useRef, useState } from 'react';
import { projects } from '../data/content';
import { Icon, Reveal, SectionHeading } from './ui';

function ProjectLinks({ project, onOpen }) {
  return (
    <div className="mt-5 flex items-center gap-5 border-t hairline pt-4 text-sm">
      <button
        type="button"
        onClick={onOpen}
        className="font-medium text-ink transition-colors duration-150 hover:text-accent-ink">
        Case study
        <Icon.Arrow className="ml-1.5 inline h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-muted transition-colors duration-150 hover:text-ink">
        <Icon.Github className="h-4 w-4" />
        Code
      </a>
      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="ml-auto inline-flex items-center gap-2 text-muted transition-colors duration-150 hover:text-ink">
        Live
        <Icon.External className="h-4 w-4" />
      </a>
    </div>
  );
}

function Cover({ project, onOpen, className = '', fit = 'object-cover' }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View details for ${project.title}`}
      className={`relative w-full overflow-hidden bg-card text-left ${className}`}>
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${fit} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
      />
      <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-ink text-paper opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
        <Icon.Arrow className="h-4 w-4 -rotate-45" />
      </span>
    </button>
  );
}

const CARD =
  'group overflow-hidden rounded-card border hairline bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-float hover:[border-color:var(--line-strong)]';

/** Wide card: cover on one side, the case in brief on the other. */
function FeaturedCard({ project, onOpen, flip }) {
  return (
    <article className={`${CARD} grid lg:grid-cols-12`}>
      <Cover
        project={project}
        onOpen={onOpen}
        fit="object-contain"
        className={`aspect-[16/10] border-b hairline lg:col-span-7 lg:aspect-auto lg:min-h-[440px] lg:border-b-0 ${
          flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'
        }`}
      />
      <div className="flex flex-col p-6 md:p-8 lg:col-span-5">
        <p className="flex items-center gap-3 font-mono text-xs text-muted">
          <span className="text-accent-ink">Featured</span>
          {project.category}
        </p>
        <h3 className="mt-3 font-display text-[28px] font-medium leading-tight tracking-[-0.02em] text-ink">
          <button type="button" onClick={onOpen} className="text-left transition-colors duration-150 hover:text-accent-ink">
            {project.title}
          </button>
        </h3>
        <p className="mt-3 text-[15px] leading-6 text-body">{project.desc}</p>
        <ul className="mt-5 space-y-2">
          {project.bullets.slice(0, 3).map((b, i) => (
            <li key={i} className="flex gap-3 text-sm leading-6 text-body">
              <Icon.Check className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="mt-auto">
          <ProjectLinks project={project} onOpen={onOpen} />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className={`${CARD} flex h-full flex-col`}>
      <Cover project={project} onOpen={onOpen} className="aspect-[16/10] border-b hairline" />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-muted">{project.category}</p>
        <h3 className="mt-2 font-display text-xl font-medium tracking-[-0.01em] text-ink">
          <button type="button" onClick={onOpen} className="text-left transition-colors duration-150 hover:text-accent-ink">
            {project.title}
          </button>
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-6 text-body">{project.desc}</p>
        <p className="mt-4 font-mono text-xs leading-5 text-muted">{project.tech.join(' · ')}</p>
        <ProjectLinks project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel relative my-8 w-full max-w-2xl overflow-hidden rounded-card bg-card shadow-float">
        <div className="flex items-start justify-between gap-4 border-b hairline p-6">
          <div>
            <p className="font-mono text-xs text-muted">{project.category}</p>
            <h3 id="project-modal-title" className="mt-2 font-display text-[28px] font-medium leading-tight tracking-[-0.02em]">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-btn text-muted transition-colors duration-150 hover:bg-raised hover:text-ink">
            <Icon.Close className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-btn border hairline object-cover"
          />

          <p className="mt-6 text-[17px] leading-[1.65] text-body">{project.desc}</p>

          <h4 className="mt-8 text-sm font-medium text-ink">What I built</h4>
          <ul className="mt-3 space-y-3">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] leading-6 text-body">
                <Icon.Check className="mt-1 h-4 w-4 shrink-0 text-accent-ink" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-8 text-sm font-medium text-ink">Technologies</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="flex gap-3 border-t hairline p-6">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost flex-1">
            <Icon.Github className="h-4 w-4" />
            Code
          </a>
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary flex-1">
            Live demo
            <Icon.External className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-y scroll-mt-16 border-t hairline">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Systems I've designed and shipped"
          description="Multi-agent platforms, retrieval systems, fine-tuned models and automation running against real workloads."
        />

        <div className="mt-12 space-y-6">
          {featured.map((project, i) => (
            <Reveal key={project.title}>
              <FeaturedCard project={project} flip={i % 2 === 1} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 60} className="h-full">
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
