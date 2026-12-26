import React, { useEffect, useRef, useState } from 'react';
import { navItems, profile } from '../data/content';
import { Icon } from './ui';

export default function Nav({ activeSection, setActiveSection, scrolled, progress }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const listRef = useRef(null);
  const linkRefs = useRef({});

  const links = navItems.filter((item) => item.id !== 'home');

  // Slide the underline onto the active link.
  useEffect(() => {
    const measure = () => {
      const el = linkRefs.current[activeSection];
      const list = listRef.current;
      if (!el || !list) return setBar((b) => ({ ...b, width: 0 }));
      const a = el.getBoundingClientRect();
      const b = list.getBoundingClientRect();
      setBar(a.width ? { left: a.left - b.left, width: a.width } : { left: 0, width: 0 });
    };
    measure();
    const settle = setTimeout(measure, 300); // re-measure once webfonts land
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(settle);
      window.removeEventListener('resize', measure);
    };
  }, [activeSection]);

  // Close the mobile panel on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ease-out ${
        scrolled || menuOpen ? 'hairline bg-paper/95 backdrop-blur-md' : 'border-transparent'
      }`}>
      <nav aria-label="Main" className="shell">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={() => setActiveSection('home')}
            className="text-[18px] font-semibold tracking-[-0.02em] text-ink">
            {profile.name}
          </a>

          <div ref={listRef} className="relative hidden items-center gap-8 lg:flex">
            {links.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  ref={(el) => (linkRefs.current[item.id] = el)}
                  onClick={() => setActiveSection(item.id)}
                  aria-current={active ? 'true' : undefined}
                  className={`py-2 text-[15px] transition-colors duration-150 ${
                    active ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}>
                  {item.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="absolute -bottom-px h-px bg-ink transition-[left,width,opacity] duration-500 ease-out"
              style={{ left: bar.left, width: bar.width, opacity: bar.width ? 1 : 0 }}
            />
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost hidden !h-10 !px-5 text-sm !text-ink sm:inline-flex">
              Résumé
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-full border hairline text-ink lg:hidden">
              <span className="flex flex-col gap-[5px]">
                <span className={`block h-[1.5px] w-4 bg-current transition-transform duration-200 ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
                <span className={`block h-[1.5px] w-4 bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-[1.5px] w-4 bg-current transition-transform duration-200 ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}>
        <div className="overflow-hidden">
          <div className="shell border-t hairline py-4">
            {links.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setActiveSection(item.id);
                  setMenuOpen(false);
                }}
                aria-current={activeSection === item.id ? 'true' : undefined}
                className={`flex h-11 items-center gap-4 rounded-btn px-3 text-[15px] ${
                  activeSection === item.id ? 'bg-raised text-ink' : 'text-body'
                }`}>
                <span className="font-mono text-xs text-accent-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-4 w-full sm:hidden">
              <Icon.Download className="h-4 w-4" />
              Download résumé
            </a>
          </div>
        </div>
      </div>

      {/* reading progress */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[2px]">
        <div
          className="h-full w-full origin-left bg-accent"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
