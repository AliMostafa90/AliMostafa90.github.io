import React from 'react';
import { techStack } from '../data/content';
import { Reveal, SectionHeading } from './ui';

const ALL = techStack.flatMap((g) => g.items);

/** One endless row; the list is doubled so the loop seam never shows. */
function Marquee({ items, reverse }) {
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`flex w-max gap-10 py-3 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 whitespace-nowrap font-display text-[28px] font-medium leading-none tracking-[-0.02em] text-ink/80 md:text-[36px]">
            {item}
            <span className="h-2 w-2 rounded-[2px] bg-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="theme-night section-y scroll-mt-16">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Stack"
          title="Tools I build production systems with"
          description="The frameworks, models and infrastructure behind the projects below."
        />
      </div>

      <div className="mt-12" aria-hidden="true">
        <Marquee items={ALL} />
      </div>

      <div className="shell">
        <Reveal>
          <dl className="mt-12 border-t hairline">
            {techStack.map((group) => (
              <div key={group.group} className="grid gap-3 border-b hairline py-5 md:grid-cols-12 md:gap-8">
                <dt className="text-[15px] text-ink md:col-span-3 md:pt-1">{group.group}</dt>
                <dd className="flex flex-wrap gap-2 md:col-span-9">
                  {group.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
