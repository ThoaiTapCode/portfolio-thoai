document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.FREELANCER_CONFIG || {};

  // Hydrate brand & contact details from config.js
  document.querySelectorAll('[data-brand]').forEach(el => {
    el.textContent = cfg.brandName || 'THOẠI STUDIO';
  });
  document.querySelectorAll('[data-fullname]').forEach(el => {
    el.textContent = cfg.fullName || 'Minh Thoại';
  });
  document.querySelectorAll('[data-phone]').forEach(el => {
    el.textContent = cfg.phone || '0900 000 000';
  });
  document.querySelectorAll('[data-email]').forEach(el => {
    el.textContent = cfg.email || 'thoai.design@gmail.com';
  });
  document.querySelectorAll('[data-zalo-link]').forEach(el => {
    el.href = cfg.zaloLink || '#lien-he';
  });

  // Live Preview Modal (Desktop / Mobile switcher)
  const modal = document.getElementById('previewModal');
  const frame = document.getElementById('previewFrame');
  const titleEl = document.getElementById('previewTitle');
  const openFullBtn = document.getElementById('previewOpenFull');
  const btnDesktop = document.getElementById('vpDesktop');
  const btnMobile = document.getElementById('vpMobile');

  document.querySelectorAll('[data-preview-url]').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.previewUrl;
      const title = btn.dataset.previewTitle;
      const mode = btn.dataset.previewMode || 'desktop';
      frame.src = url;
      titleEl.textContent = title;
      openFullBtn.href = url;
      if (mode === 'mobile') {
        frame.classList.add('mobile');
        btnMobile.classList.add('active');
        btnDesktop.classList.remove('active');
      } else {
        frame.classList.remove('mobile');
        btnDesktop.classList.add('active');
        btnMobile.classList.remove('active');
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  btnDesktop.addEventListener('click', () => {
    frame.classList.remove('mobile');
    btnDesktop.classList.add('active');
    btnMobile.classList.remove('active');
  });

  btnMobile.addEventListener('click', () => {
    frame.classList.add('mobile');
    btnMobile.classList.add('active');
    btnDesktop.classList.remove('active');
  });

  document.getElementById('closePreview').addEventListener('click', () => {
    modal.classList.remove('open');
    frame.src = 'about:blank';
    document.body.style.overflow = '';
  });
});
