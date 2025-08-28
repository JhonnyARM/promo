const btn = document.getElementById('themeToggle');

function setButtonLabel(theme) {
  // Cambiar icono visible según el tema
  const sun = document.getElementById('icon-sun');
  const moon = document.getElementById('icon-moon');
  if (theme === 'light') {
    sun.style.display = 'inline';
    moon.style.display = 'none';
    btn.setAttribute('aria-label', 'Cambiar a modo oscuro');
  } else {
    sun.style.display = 'none';
    moon.style.display = 'inline';
    btn.setAttribute('aria-label', 'Cambiar a modo claro');
  }
}

function applyTheme(theme) {
  if (theme) {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    // Sin preferencia guardada: quitar data-theme y dejar que actúe prefers-color-scheme
    document.documentElement.removeAttribute('data-theme');
  }
  document.documentElement.style.colorScheme =
    theme ||
    (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  setButtonLabel(theme || document.documentElement.style.colorScheme);
}

// 1) Cargar preferencia guardada si existe
const saved = localStorage.getItem('theme'); // 'light' | 'dark' | null
applyTheme(saved);

// 2) Alternar al hacer click
btn.addEventListener('click', () => {
  // Si no hay preferencia guardada, deducir el tema actual desde color-scheme
  const current =
    localStorage.getItem('theme') || document.documentElement.style.colorScheme;
  const next = current === 'light' ? 'dark' : 'light';
  localStorage.setItem('theme', next);
  applyTheme(next);
});
