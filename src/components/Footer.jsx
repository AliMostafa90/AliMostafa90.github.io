import React from 'react';
import { navItems, profile } from '../data/content';
import { Icon } from './ui';

export default function Footer() {
  return (
    <footer className="theme-night border-t hairline">
      <div className="shell py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="leading-tight">
              <div className="text-[15px] font-medium text-ink">{profile.name}</div>
              <div className="mt-1 text-sm text-muted">
                {profile.roles[0]} · {profile.location}
              </div>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-muted transition-colors duration-150 hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
               className="text-muted transition-colors duration-150 hover:text-ink">
              <Icon.Github className="h-4 w-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
               className="text-muted transition-colors duration-150 hover:text-ink">
              <Icon.Linkedin className="h-4 w-4" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email"
               className="text-muted transition-colors duration-150 hover:text-ink">
              <Icon.Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-10 border-t hairline pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
