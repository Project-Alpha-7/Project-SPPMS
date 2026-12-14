/*
 * Loaded synchronously right after the Tailwind CDN script on every page.
 * 1. Applies the saved theme before first paint (no flash).
 * 2. Configures Tailwind with the Material 3 design tokens (Stitch export, Dec 2026), mapped to CSS variables
 *    (defined in /css/site.css) so every colour switches with the light/dark theme.
 */
(function applyTheme() {
  var t = null;
  try { t = localStorage.getItem('pf-theme'); } catch (e) { /* storage blocked */ }
  if (!t) t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  var root = document.documentElement;
  root.classList.toggle('dark', t === 'dark');
  root.classList.toggle('light', t !== 'dark');
  root.style.colorScheme = t;
})();

(function configureTailwind() {
  var names = [
    'primary', 'on-primary', 'primary-container', 'on-primary-container', 'primary-fixed', 'primary-fixed-dim',
    'on-primary-fixed', 'on-primary-fixed-variant', 'inverse-primary', 'surface-tint',
    'secondary', 'on-secondary', 'secondary-container', 'on-secondary-container', 'secondary-fixed',
    'secondary-fixed-dim', 'on-secondary-fixed', 'on-secondary-fixed-variant',
    'tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container', 'tertiary-fixed',
    'tertiary-fixed-dim', 'on-tertiary-fixed', 'on-tertiary-fixed-variant',
    'error', 'on-error', 'error-container', 'on-error-container',
    'background', 'on-background', 'surface', 'on-surface', 'surface-variant', 'on-surface-variant',
    'surface-dim', 'surface-bright', 'surface-container-lowest', 'surface-container-low', 'surface-container',
    'surface-container-high', 'surface-container-highest', 'inverse-surface', 'inverse-on-surface',
    'outline', 'outline-variant',
    'accent-blue', 'accent-magenta', 'accent-violet', 'accent-cyan', 'success', 'on-success', 'success-container', 'on-success-container',
  ];
  var colors = {};
  names.forEach(function (n) { colors[n] = 'rgb(var(--c-' + n + ') / <alpha-value>)'; });
  var sans = ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'];
  var display = ['Outfit', 'Roboto', 'system-ui', 'sans-serif'];
  var mono = ['"Roboto Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'];
  window.tailwind = window.tailwind || {};
  tailwind.config = {
    darkMode: 'class',
    future: { hoverOnlyWhenSupported: true },
    theme: {
      extend: {
        colors: colors,
        borderRadius: { sm: '0.5rem', DEFAULT: '0.75rem', md: '1rem', lg: '1.25rem', xl: '1.5rem', '2xl': '1.75rem', '3xl': '2rem', full: '9999px' },
        spacing: {
          'space-xs': '0.25rem', 'space-sm': '0.5rem', 'space-md': '1rem', 'space-lg': '1.5rem', 'space-xl': '2.25rem',
          gutter: '1rem', 'gutter-lg': '1.5rem', margin: '1rem', 'margin-md': '1.5rem', 'margin-lg': '2.5rem',
        },
        fontFamily: {
          sans: sans, display: display, mono: mono,
          'display-lg': display, 'headline-xl': display, 'headline-xl-mobile': display, 'headline-lg': display,
          'headline-sm': display, 'title-md': display, 'body-lg': sans, 'body-md': sans, 'body-sm': sans,
          'label-lg': display, 'label-md': mono, 'label-tech': mono,
        },
        fontSize: {
          'display-lg': ['44px', { lineHeight: '52px', letterSpacing: '-0.02em', fontWeight: '600' }],
          'headline-xl': ['32px', { lineHeight: '40px', letterSpacing: '-0.015em', fontWeight: '600' }],
          'headline-xl-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.015em', fontWeight: '600' }],
          'headline-lg': ['24px', { lineHeight: '32px', fontWeight: '600' }],
          'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '500' }],
          'title-md': ['18px', { lineHeight: '24px', fontWeight: '500' }],
          'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
          'body-md': ['14px', { lineHeight: '21px', fontWeight: '400' }],
          'body-sm': ['13px', { lineHeight: '19px', fontWeight: '400' }],
          'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '500' }],
          'label-md': ['11px', { lineHeight: '16px', letterSpacing: '0.06em', fontWeight: '500' }],
          'label-tech': ['10px', { lineHeight: '14px', letterSpacing: '0.08em', fontWeight: '500' }],
        },
      },
    },
  };
})();
