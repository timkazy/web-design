(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('TextToSql-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  root.setAttribute('data-theme', initial);

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const updateLabel = (theme) => {
      btn.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    };

    updateLabel(initial);

    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('TextToSql-theme', next);
      updateLabel(next);
    });
  });
})();
