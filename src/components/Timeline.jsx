import React, { useEffect, useRef, useState } from 'react';
import { certifications, timeline } from '../data/content';
import { Reveal, SectionHeading } from './ui';

/** 0 → 1 as the list scrolls past the middle of the viewport. */
function useRailProgress() {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      setP(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return [ref, p];
}

export default function Timeline() {
  const [railRef, progress] = useRailProgress();
  const step = 1 / timeline.length;

  return (
    <section id="experience" className="section-y scroll-mt-16 border-t hairline">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Where I've built and studied"
          description="Engineering internships and academic work, most recent first."
        />

        <ol ref={railRef} className="relative mt-12">
          {/* rail */}
          <span aria-hidden="true" className="absolute bottom-2 left-[4.5px] top-2 w-[2px] bg-ink/10" />
          <span
            aria-hidden="true"
            className="absolute left-[4.5px] top-2 w-[2px] origin-top bg-accent"
            style={{ bottom: 8, transform: `scaleY(${progress})` }}
          />

          {timeline.map((entry, i) => {
            const lit = progress > i * step + 0.02;
            return (
              <li key={`${entry.org}-${i}`} className="relative pb-12 pl-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full border-2 transition-[background-color,border-color,transform] duration-300 ease-out ${
                    lit ? 'scale-110 border-accent bg-accent' : 'border-ink/25 bg-paper'
                  }`}
                />
                <Reveal>
                  <div className="grid gap-3 md:grid-cols-12 md:gap-8">
                    <p className="font-mono text-sm text-muted tabular-nums md:col-span-3 md:pt-1.5">
                      {entry.period}
                    </p>
                    <div className="md:col-span-9">
                      <h3 className="font-display text-[26px] font-medium leading-tight tracking-[-0.015em]">{entry.org}</h3>
                      <p className="mt-1 text-[15px] text-ink">{entry.role}</p>
                      <ul className="mt-4 space-y-2">
                        {entry.points.map((p, j) => (
                          <li key={j} className="flex gap-3 text-[15px] leading-6 text-body">
                            <span className="mt-[11px] h-px w-3 shrink-0 bg-muted" aria-hidden="true" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal>
          <div className="mt-20 grid gap-3 border-t hairline pt-10 md:grid-cols-12 md:gap-8">
            <h3 className="text-[15px] text-ink md:col-span-3">Certifications</h3>
            <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-9">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="group border-b hairline py-3 transition-colors duration-150">
                  <p className="text-[15px] text-ink transition-colors duration-150 group-hover:text-accent-ink">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
