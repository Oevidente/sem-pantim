document.addEventListener('DOMContentLoaded', () => {
  // Surgimento gentil das seções ao rolar
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealItems.length) {
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Menu móvel
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.getElementById('nav-menu');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
      });
    });
  }

  // Botão Entrar (mantém comportamento local sem navegação quebrada)
  const loginBtn = document.getElementById('btn-login');
  const loginNotice = document.getElementById('login-notice');
  const loginClose = document.getElementById('login-notice-close');

  if (loginBtn && loginNotice) {
    loginBtn.addEventListener('click', () => {
      const isHidden = loginNotice.hasAttribute('hidden');
      if (isHidden) {
        loginNotice.removeAttribute('hidden');
      } else {
        loginNotice.setAttribute('hidden', '');
      }
    });
  }

  if (loginClose && loginNotice) {
    loginClose.addEventListener('click', () => {
      loginNotice.setAttribute('hidden', '');
      loginBtn?.focus();
    });
  }

  // Fachada leve do YouTube: só carrega o iframe ao clicar
  const videoFacadeBtn = document.querySelector('.video-facade-btn');
  if (videoFacadeBtn) {
    videoFacadeBtn.addEventListener('click', () => {
      const container = videoFacadeBtn.closest('.video-facade');
      const videoId = videoFacadeBtn.getAttribute('data-video-id');
      if (!container || !videoId) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      iframe.title = 'Apresentação do Programação Sem Pantim';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;

      container.replaceChildren(iframe);
      iframe.focus();
    });
  }

  // Validação e confirmação do formulário único de participação
  const form = document.getElementById('join-form');
  const feedback = document.getElementById('join-feedback');
  if (!form || !feedback) return;

  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const nameError = form.querySelector('[data-error-for="name"]');
  const emailError = form.querySelector('[data-error-for="email"]');

  function clearFieldError(input, errorEl) {
    if (!input || !errorEl) return;
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.setAttribute('hidden', '');
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.removeAttribute('hidden');
  }

  nameInput?.addEventListener('input', () => {
    clearFieldError(nameInput, nameError);
  });

  emailInput?.addEventListener('input', () => {
    clearFieldError(emailInput, emailError);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    clearFieldError(nameInput, nameError);
    clearFieldError(emailInput, emailError);
    feedback.setAttribute('hidden', '');

    const nameValue = nameInput ? nameInput.value.trim() : '';
    const emailValue = emailInput ? emailInput.value.trim() : '';
    let firstInvalid = null;

    if (!nameValue) {
      setFieldError(nameInput, nameError, 'Informe o seu nome.');
      firstInvalid = firstInvalid || nameInput;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue || !emailPattern.test(emailValue)) {
      setFieldError(emailInput, emailError, 'Informe um e-mail válido.');
      firstInvalid = firstInvalid || emailInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    feedback.textContent = `Pronto, ${nameValue}! Recebemos o seu interesse (${emailValue}). O contato será feito pelo e-mail informado.`;
    feedback.removeAttribute('hidden');
    form.reset();
  });
});
