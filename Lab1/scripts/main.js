document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const themeBtn = document.getElementById('theme-toggle');
  const burgerBtn = document.getElementById('burger-toggle');
  const nav = document.getElementById('main-nav');
  const progressBar = document.getElementById('scroll-progress');
  const heroBg = document.querySelector('.hero-bg');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const THEME_KEY = 'lab1-theme';

  // 1. Тёмная тема: восстановление из localStorage и учёт prefers-color-scheme
  const getEffectiveTheme = () => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme, persist = false) => {
    root.setAttribute('data-theme', theme);
    if (persist) {
      localStorage.setItem(THEME_KEY, theme);
    }
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? 'Светлая' : 'Тёмная';
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme, false);
  } else if (themeBtn) {
    themeBtn.textContent = getEffectiveTheme() === 'dark' ? 'Светлая' : 'Тёмная';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || getEffectiveTheme();
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  // 2. Мобильное меню-бургер с блокировкой скролла body
  if (burgerBtn && nav) {
    const setMenuState = (isOpen) => {
      nav.classList.toggle('is-open', isOpen);
      body.classList.toggle('menu-open', isOpen);
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    };

    burgerBtn.addEventListener('click', () => {
      setMenuState(!nav.classList.contains('is-open'));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // 3. Анимация появления блоков при скролле (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  // 4. Прогресс-бар прокрутки и параллакс hero-секции
  let ticking = false;
  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${progress}%`;
    }

    if (heroBg && !prefersReducedMotion.matches) {
      heroBg.style.transform = `translateY(${scrollTop * 0.45}px)`;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  onScroll();
});
