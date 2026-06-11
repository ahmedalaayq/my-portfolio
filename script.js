
(() => {
  const doc = document.documentElement;
  const navbar = document.getElementById('navbar');
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const backToTop = document.getElementById('back-to-top');
  const typewriterEl = document.getElementById('typewriter');
  const heroCanvas = document.getElementById('hero-canvas');

  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (window.scrollY > 300) {
      backToTop.hidden = false;
    } else {
      backToTop.hidden = true;
    }
  };
  window.addEventListener('scroll', onScroll);

  const setTheme = (theme) => {
    doc.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-moon';
    } else {
      themeIcon.className = 'fa-solid fa-sun';
    }
  };
  const initTheme = () => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (prefersDark ? 'dark' : 'light'));
  };
  themeBtn.addEventListener('click', () => {
    const current = doc.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
  initTheme();

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const roles = ['Flutter Developer', 'Mobile Engineer', 'Open‑Source Contributor', 'Tech Mentor'];
  let roleIndex = 0;
  let charIndex = 0;
  const type = () => {
    if (!typewriterEl) return;
    const current = roles[roleIndex];
    typewriterEl.textContent = current.slice(0, charIndex);
    charIndex++;
    if (charIndex > current.length) {
      setTimeout(() => {
        erase();
      }, 1500);
    } else {
      setTimeout(type, 80);
    }
  };
  const erase = () => {
    if (!typewriterEl) return;
    const current = roles[roleIndex];
    typewriterEl.textContent = current.slice(0, charIndex);
    charIndex--;
    if (charIndex < 0) {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 300);
    } else {
      setTimeout(erase, 40);
    }
  };
  type();

  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealElements.forEach((el) => observer.observe(el));

  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    const dotSize = 2;
    const spacing = 30;
    const draw = () => {
      const { width, height } = heroCanvas;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }
    };
    const resize = () => {
      heroCanvas.width = heroCanvas.offsetWidth;
      heroCanvas.height = heroCanvas.offsetHeight;
      draw();
    };
    window.addEventListener('resize', resize);
    resize();
  }
})();