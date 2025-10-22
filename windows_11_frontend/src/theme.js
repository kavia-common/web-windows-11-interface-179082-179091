export const OceanTheme = {
  name: 'Ocean Professional',
  primary: '#2563EB',
  accent: '#F59E0B',
  error: '#EF4444',
  background: '#f9fafb',
  surface: '#ffffff',
  text: '#111827',
};

// PUBLIC_INTERFACE
export function applyThemeToDocument(themeName) {
  /** Apply theme attribute to the root HTML to trigger CSS variables. */
  const isDark = themeName === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}
