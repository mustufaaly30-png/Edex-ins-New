/* ==========================================================================
   EDEX Institute — Interactive Mega-Menus, Mobile Drawer, Modals & UX
   ========================================================================== */

(function () {
  const triggers = Array.from(document.querySelectorAll('[data-mega-trigger]'));
  const menus = Array.from(document.querySelectorAll('[data-mega-panel]'));
  const backdrop = document.getElementById('megaBackdrop');
  let activeKey = null;
  let closeTimer = null;

  function cancelClose() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimer = setTimeout(() => closeAllMega(), 180);
  }

  function isDesktopHover() {
    return window.innerWidth > 1200 && window.matchMedia('(hover: hover)').matches;
  }

  function closeAllMega() {
    cancelClose();
    activeKey = null;
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    menus.forEach((panel) => panel.classList.remove('is-open'));
    if (backdrop) backdrop.classList.remove('is-open');
  }

  function openMega(key, toggle = false) {
    cancelClose();
    if (toggle && activeKey === key) {
      closeAllMega();
      return;
    }
    activeKey = key;
    triggers.forEach((btn) => {
      const isMatch = btn.getAttribute('data-mega-trigger') === key;
      btn.setAttribute('aria-expanded', String(isMatch));
    });
    menus.forEach((panel) => {
      const isMatch = panel.getAttribute('data-mega-panel') === key;
      panel.classList.toggle('is-open', isMatch);
    });
    if (backdrop) backdrop.classList.add('is-open');
  }

  triggers.forEach((btn) => {
    const key = btn.getAttribute('data-mega-trigger');
    btn.addEventListener('mouseenter', () => {
      if (isDesktopHover()) openMega(key, false);
    });
    btn.addEventListener('mouseleave', () => {
      if (isDesktopHover()) scheduleClose();
    });
    btn.addEventListener('focus', () => {
      if (window.innerWidth > 1200) openMega(key, false);
    });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openMega(key, !isDesktopHover());
    });
  });

  menus.forEach((panel) => {
    panel.addEventListener('mouseenter', () => {
      if (isDesktopHover()) cancelClose();
    });
    panel.addEventListener('mouseleave', () => {
      if (isDesktopHover()) scheduleClose();
    });
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeAllMega);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllMega();
      closeModal();
      closeDrawer();
    }
  });

  document.addEventListener('click', (e) => {
    if (!activeKey) return;
    const insideMenu = e.target.closest('[data-mega-panel]');
    const insideTrigger = e.target.closest('[data-mega-trigger]');
    if (!insideMenu && !insideTrigger) {
      closeAllMega();
    }
  });

  /* Mobile Drawer */
  const drawer = document.getElementById('mobileDrawer');
  const drawerOpen = document.getElementById('mobileMenuOpen');
  const drawerClose = document.getElementById('mobileMenuClose');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (drawerOpen) drawerOpen.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-mobile-accordion]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('data-mobile-accordion');
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const isOpen = panel.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const sign = btn.querySelector('.accordion-sign');
      if (sign) sign.textContent = isOpen ? '−' : '+';
    });
  });

  /* Modal & Toast helper for unbuilt subpages / video previews */
  const modal = document.getElementById('infoModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function openModal(title, body) {
    if (!modal) return;
    closeAllMega();
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-open'), 2800);
  }

  document.querySelectorAll('[data-video-title]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(
        el.getAttribute('data-video-title'),
        'Video preview placeholder — this connects to your introduction video URL once you provide it.'
      );
    });
  });

  document.querySelectorAll('[data-placeholder-page]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const pageName = el.getAttribute('data-placeholder-page');
      showToast(`${pageName} — ready to build in the next batch.`);
    });
  });

  const signInBtn = document.getElementById('signInBtn');
  if (signInBtn) {
    signInBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(
        'Sign In to EDEX Institute',
        'Your learning portal authentication flow will connect here. All courses, certificates, and institutional reports remain accessible from your dashboard.'
      );
    });
  }

  /* Responsive Figma 1920px canvas scaler:
     Desktop (>1200px): pixel-identical Figma scale.
     Tablet/Mobile (<=1200px): disable transform scale so real responsive CSS takes over! */
  function scaleFigmaCanvas() {
    const stage = document.querySelector('.figma-stage');
    const canvas = document.querySelector('.figma-canvas');
    if (!stage || !canvas) return;
    const viewportW = document.documentElement.clientWidth || window.innerWidth;
    if (viewportW <= 1200) {
      canvas.style.transform = 'none';
      canvas.style.marginLeft = '0px';
      canvas.style.width = '100%';
      stage.style.height = 'auto';
    } else if (viewportW >= 1920) {
      canvas.style.width = '1920px';
      canvas.style.transform = 'none';
      canvas.style.marginLeft = Math.max(0, (viewportW - 1920) / 2) + 'px';
      stage.style.height = 'auto';
    } else {
      const scale = viewportW / 1920;
      canvas.style.width = '1920px';
      canvas.style.marginLeft = '0px';
      canvas.style.transform = 'scale(' + scale + ')';
      stage.style.height = Math.ceil(canvas.scrollHeight * scale) + 'px';
    }
  }
  scaleFigmaCanvas();
  window.addEventListener('resize', scaleFigmaCanvas);
  window.addEventListener('load', scaleFigmaCanvas);
  setTimeout(scaleFigmaCanvas, 250);
})();
