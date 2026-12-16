const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('open', open);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
    menu.focus();
  }
});
nav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});
const themeToggle = document.querySelector('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const effectiveTheme = () => {
  const preference = document.documentElement.dataset.theme;
  return preference === 'light' || preference === 'dark' ? preference : (systemDark.matches ? 'dark' : 'light');
};
const updateThemeToggle = () => {
  if (!themeToggle) return;
  const dark = effectiveTheme() === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  themeToggle.setAttribute('title', label);
  themeToggle.setAttribute('aria-checked', String(dark));
};
if (themeToggle) {
  themeToggle.hidden = false;
  updateThemeToggle();
  themeToggle.addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    updateThemeToggle();
  });
  systemDark.addEventListener('change', updateThemeToggle);
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
