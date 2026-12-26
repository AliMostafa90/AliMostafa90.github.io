/** @type {import('tailwindcss').Config} */

// Colors are CSS variables (see src/index.css) so a section can flip to the
// dark "night" theme with one class and every component follows.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: v('paper'),     // page background
        card: v('card'),       // raised cards
        raised: v('raised'),   // inputs, tags, active rows
        ink: v('ink'),         // primary text, primary button
        body: v('body'),       // secondary text
        muted: v('muted'),     // meta, captions, icons
        accent: {
          DEFAULT: v('accent'),  // terracotta fills
          ink: v('accent-ink'),  // terracotta as text
        },
        positive: v('positive'),
        negative: v('negative'),
      },

      fontFamily: {
        display: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },

      borderRadius: {
        card: '16px',
        btn: '10px',
        tag: '6px',
      },

      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.3)',
        float: '0 24px 48px -12px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(0, 0, 0, 0.3)',
      },

      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },

      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
        'marquee-rev': 'marquee 46s linear infinite reverse',
        blink: 'blink 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
