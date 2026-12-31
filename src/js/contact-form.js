export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = form.querySelector('[data-status]');
  const fields = ['cf-name', 'cf-email', 'cf-subject', 'cf-message'];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const messages = {
    'cf-name': 'Please, enter your name',
    'cf-email': 'Please, enter your email',
    'cf-subject': 'Please, enter a subject',
    'cf-message': 'Please, enter your message',
  };

  const setError = (id, message) => {
    const input = document.getElementById(id);
    const errorEl = form.querySelector(`[data-error-for="${id}"]`);
    if (!input || !errorEl) return;

    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  };

  const validateField = (id) => {
    const input = document.getElementById(id);
    if (!input) return true;

    const value = input.value.trim();

    if (!value) {
      setError(id, messages[id]);
      return false;
    }

    if (id === 'cf-email' && !emailRegex.test(value)) {
      setError(id, 'Please, enter a valid email');
      return false;
    }

    setError(id, '');
    return true;
  };

  // Валидация при вводе, если поле уже в состоянии ошибки
  fields.forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;

    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) validateField(id);
    });

    input.addEventListener('blur', () => {
      if (input.value.trim()) validateField(id);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = fields.map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      if (status) {
        status.textContent = 'Please, fix the highlighted fields';
        status.classList.remove('is-success');
        status.classList.add('is-error');
      }
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Отправка формы будет на этапе WordPress.
    // Пока — заглушка с успешным сообщением.
    if (status) {
      status.textContent = 'Thank you for your message! I will be in touch soon.';
      status.classList.remove('is-error');
      status.classList.add('is-success');
    }

    form.reset();
  });
}
