import React, { useEffect, useState } from 'react';
import { profile, stats } from '../data/content';
import { Icon, Reveal, RiseText, Socials, prefersReducedMotion } from './ui';

/** Terminal-style line that types a phrase, deletes it, then types the next. */
function Typewriter({ phrases, typeMs = 70, deleteMs = 35, holdMs = 1600 }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    let len = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const word = phrases[i];
      if (!deleting) {
        len += 1;
        setText(word.slice(0, len));
        if (len === word.length) {
          deleting = true;
          timer = setTimeout(tick, holdMs);
          return;
        }
        timer = setTimeout(tick, typeMs);
      } else {
        len -= 1;
        setText(word.slice(0, len));
        if (len === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, deleteMs);
      }
    };
    setText('');
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [phrases, typeMs, deleteMs, holdMs]);

  return (
    <p className="font-mono text-[17px] text-accent-ink md:text-lg" aria-label={phrases.join(', ')}>
      <span aria-hidden="true">
        {'> '}
        {text}
        <span className="ml-0.5 inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] animate-blink bg-accent" />
      </span>
    </p>
  );
}

const BADGES = [`${stats[0].value} ${stats[0].label.toLowerCase()}`, `${stats[1].value} ${stats[1].label.toLowerCase()}`, profile.location];

const TYPED = ['AI Engineer', 'AI Automation Engineer', 'Multi-agent systems', 'RAG pipelines', 'n8n automations', 'Fine-tuned LLMs'];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section id="home" className="scroll-mt-24 pt-32 lg:pt-40">
      <div className="shell pb-24 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <ul className="flex flex-wrap gap-2">
                <li className="pill gap-2 text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Open to AI roles
                </li>
                {BADGES.map((b) => (
                  <li key={b} className="pill">{b}</li>
                ))}
              </ul>
            </Reveal>

            <h1 className="mt-8 font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[68px]">
              <RiseText text={`Hi, I'm ${profile.name}.`} play={mounted} delay={100} step={70} className="block" />
              <RiseText text="I build" play={mounted} delay={420} step={70} />
              <RiseText text="agents that do real work." play={mounted} delay={560} step={70} className="text-accent-ink" />
            </h1>

            <Reveal delay={700}>
              <div className="mt-6">
                <Typewriter phrases={TYPED} />
              </div>

              <p className="mt-6 max-w-[34rem] text-lg leading-[1.6] text-body">{profile.tagline}</p>
            </Reveal>

            <Reveal delay={460}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary sm:min-w-[200px]">
                  View work
                  <Icon.Arrow className="btn-arrow h-4 w-4" />
                </a>
                <a href={profile.cv} target="_blank" rel="noreferrer" className="btn-ghost">
                  Résumé
                  <Icon.External className="h-4 w-4" />
                </a>
              </div>

              <Socials profile={profile} className="mt-12" />
            </Reveal>
          </div>

          {/* portrait — wipes up from the bottom on load */}
          <div className="lg:col-span-5">
            <div
              className="group mx-auto max-w-[420px] overflow-hidden rounded-[20px] border hairline bg-card transition-[clip-path] duration-[1200ms] ease-out lg:ml-auto lg:mr-0"
              style={{
                clipPath: mounted ? 'inset(0 0 0 0 round 20px)' : 'inset(100% 0 0 0 round 20px)',
                transitionDelay: '250ms',
              }}>
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="844"
                height="1056"
                fetchpriority="high"
                className="aspect-[4/5] w-full object-cover"
                style={{
                  transform: mounted ? 'scale(1)' : 'scale(1.15)',
                  transition: 'transform 1800ms cubic-bezier(0.22,1,0.36,1) 250ms',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
