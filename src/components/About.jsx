import React from 'react';
import { about, languages, softSkills } from '../data/content';
import { Icon, Reveal, SectionHeading } from './ui';

export default function About() {
  return (
    <section id="about" className="section-y scroll-mt-16 border-t hairline">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow="About" title={about.heading} />
            <Reveal delay={120}>
              <div className="mt-8 flex gap-8 text-sm">
                {languages.map((l) => (
                  <p key={l.name}>
                    <span className="text-ink">{l.name}</span>
                    <span className="text-muted"> · {l.level}</span>
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="space-y-4 lg:pt-9">
                {about.body.map((paragraph, i) => (
                  <p key={i} className="text-[17px] leading-[1.65] text-body">{paragraph}</p>
                ))}
              </div>

              <ul className="mt-10 grid gap-x-8 border-t hairline sm:grid-cols-2">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 border-b hairline py-3">
                    <Icon.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                    <span className="text-[15px] text-ink">{h}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm leading-6 text-muted">
                <span className="text-body">Working style</span>
                {'  ·  '}
                {softSkills.join(', ')}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
