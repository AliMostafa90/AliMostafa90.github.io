import React, { useEffect, useRef, useState } from 'react';

/** True once the element has scrolled into view (stays true). */
export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Fades and rises its children in when scrolled into view. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, shown] = useInView({ threshold: 0.1, rootMargin: '0px 0px -72px 0px' });
  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${shown ? 'reveal--in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

/** Splits text into words that rise from a mask one after another. */
export function RiseText({ text, as: Tag = 'span', className = '', delay = 0, step = 50, play }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const on = play ?? inView;
  return (
    <Tag ref={ref} className={`${className} ${on ? 'rise--in' : ''}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <React.Fragment key={i}>
          <span className="rise-word" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * step}ms` }}>{word}</span>
          </span>
          {' '}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/** Counts a figure like "10+" up from zero when it enters the view. */
export function CountUp({ value, duration = 1400 }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const countable = target !== null && target < 1000;
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [n, setN] = useState(countable ? 0 : target);

  useEffect(() => {
    if (!inView || !countable) return;
    if (prefersReducedMotion()) return setN(target);
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, countable, target, duration]);

  if (!match) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{n}{match[2]}</span>
    </span>
  );
}

/**
 * Section header. The mono index ("01") is the site's signature: the same step
 * numbering the hero's agent trace uses.
 */
export function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <Reveal>
          <p className="flex items-baseline gap-3 text-sm text-muted">
            {index && <span className="font-mono text-xs text-accent-ink">{index}</span>}
            {eyebrow}
          </p>
        </Reveal>
      )}
      <RiseText
        as="h2"
        text={title}
        className="mt-4 block text-balance font-display text-[36px] font-medium leading-[1.08] tracking-[-0.025em] text-ink md:text-[48px]"
      />
      {description && (
        <Reveal delay={120}>
          <p className="mt-4 max-w-xl text-lg leading-[1.6] text-body">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

/**
 * Social links as square icon tiles with a name and handle beside them.
 * `which` picks and orders the channels.
 */
export function Socials({ profile, which = ['github', 'linkedin', 'email'], className = '' }) {
  const all = {
    github: { label: 'GitHub', handle: 'Code and repos', href: profile.github, Glyph: Icon.Github, external: true },
    linkedin: { label: 'LinkedIn', handle: 'in/ali-mostafa', href: profile.linkedin, Glyph: Icon.Linkedin, external: true },
    email: { label: 'Email', handle: profile.email, href: `mailto:${profile.email}`, Glyph: Icon.Mail },
    phone: { label: 'Phone', handle: profile.phone, href: profile.phoneHref, Glyph: Icon.Phone },
  };
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-4 ${className}`}>
      {which.map((key) => {
        const { label, handle, href, Glyph, external } = all[key];
        return (
          <li key={key}>
            <a
              href={href}
              className="social"
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="social-tile">
                <Glyph className="h-5 w-5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[15px] font-medium text-ink">{label}</span>
                <span className="mt-0.5 block truncate text-sm text-muted">{handle}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export const Icon = {
  Github: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5.01 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  Linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 5.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 8.9h3.1V21H3.4V8.9Zm5.53 0h2.97v1.65h.04c.41-.78 1.42-1.6 2.93-1.6 3.13 0 3.71 2.06 3.71 4.74V21h-3.1v-5.66c0-1.35-.02-3.09-1.88-3.09-1.88 0-2.17 1.47-2.17 2.99V21h-3.1V8.9Z" />
    </svg>
  ),
  Mail: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
    </svg>
  ),
  Phone: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Pin: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" />
      <path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  ),
  Download: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3v12M7 12l5 5 5-5M5 21h14" />
    </svg>
  ),
  Arrow: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  External: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 4h6v6M20 4l-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  ),
  Close: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
  Check: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m5 13 4 4L19 7" />
    </svg>
  ),
};
