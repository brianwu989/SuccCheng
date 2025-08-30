(function () {
  function ensureLightbox() {
    let backdrop = document.querySelector('.lightbox-backdrop');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.innerHTML = `
      <div class="lightbox-close" aria-label="Close" role="button" tabindex="0">✕</div>
      <div class="lightbox-content"><img alt=""></div>
      <div class="lightbox-caption" aria-live="polite"></div>
    `;
    document.body.appendChild(backdrop);

    // 點背景或關閉鈕關閉
    backdrop.addEventListener('click', (e) => {
      if (e.target.classList.contains('lightbox-backdrop') ||
          e.target.classList.contains('lightbox-close')) {
        backdrop.classList.remove('show');
      }
    });

    // Esc 關閉
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') backdrop.classList.remove('show');
    });

    return backdrop;
  }

  function openLightbox(src, alt, caption) {
    const backdrop = ensureLightbox();
    const img = backdrop.querySelector('img');
    const cap = backdrop.querySelector('.lightbox-caption');
    img.src = src;
    img.alt = alt || '';
    cap.textContent = caption || '';
    backdrop.classList.add('show');
  }

  function bindGrid() {
    document.querySelectorAll('.img-grid a[data-lightbox]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const href = a.getAttribute('href');
        const alt  = a.querySelector('img')?.getAttribute('alt') || '';
        const cap  = a.getAttribute('data-caption') || '';
        openLightbox(href, alt, cap);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindGrid);
  } else {
    bindGrid();
  }
})();
