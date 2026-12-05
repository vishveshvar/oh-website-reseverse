import { gsap } from './vendor/libraries.js';

/**
 * Custom executive editorial cursor.
 * Uses gsap.quickTo when available, with GPU-composited translate3d + inertial damping fallback
 * for older GSAP 3.x bundles. Automatically disabled on touch / coarse-pointer devices.
 */
export function initEditorialCursor() {
  if (typeof window === 'undefined') return;
  const isCoarse = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isCoarse) return;
  if (document.querySelector('.ak-cursor')) return;

  const root = document.createElement('div');
  root.className = 'ak-cursor';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `
    <div class="ak-cursor-ring"><span class="ak-cursor-label">VIEW</span></div>
    <div class="ak-cursor-dot"></div>
  `;
  document.body.appendChild(root);
  document.body.classList.add('has-ak-cursor');

  const ring = root.querySelector('.ak-cursor-ring');
  const dot = root.querySelector('.ak-cursor-dot');

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let dX = targetX, dY = targetY;
  let rX = targetX, rY = targetY;

  const hasQuickTo = typeof gsap.quickTo === 'function';
  const dotX = hasQuickTo ? gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' }) : null;
  const dotY = hasQuickTo ? gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' }) : null;
  const ringX = hasQuickTo ? gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' }) : null;
  const ringY = hasQuickTo ? gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' }) : null;

  let visible = false;
  let activeMagnet = null;
  let magTargetX = 0;
  let magTargetY = 0;
  let magCurX = 0;
  let magCurY = 0;

  const interactiveSelector = 'a, button, .site_button, .menu_button, .faq_head, .ak_tab_btn, .ak_pill, .equalizer';
  const magneticSelector = '.clouds .site_button, .menu_button, .lb_set, .ak_btn_submit, .ak_tab_btn';
  const personaSelector = '.menu_items li a';

  if (!hasQuickTo) {
    const tick = () => {
      if (visible) {
        dX += (targetX - dX) * 0.45;
        dY += (targetY - dY) * 0.45;
        rX += (targetX - rX) * 0.18;
        rY += (targetY - rY) * 0.18;
        dot.style.transform = `translate3d(${dX.toFixed(2)}px, ${dY.toFixed(2)}px, 0)`;
        ring.style.transform = `translate3d(${rX.toFixed(2)}px, ${rY.toFixed(2)}px, 0)`;
      }
      if (activeMagnet) {
        magCurX += (magTargetX - magCurX) * 0.22;
        magCurY += (magTargetY - magCurY) * 0.22;
        gsap.set(activeMagnet, { x: magCurX, y: magCurY });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function showCursor() {
    if (!visible) {
      visible = true;
      root.classList.add('is-visible');
    }
  }

  window.addEventListener('pointermove', (e) => {
    showCursor();
    targetX = e.clientX;
    targetY = e.clientY;
    if (hasQuickTo) {
      dotX(targetX);
      dotY(targetY);
      ringX(targetX);
      ringY(targetY);
    }

    if (activeMagnet) {
      const rect = activeMagnet.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
      magTargetX = Math.max(-1, Math.min(1, relX)) * 8;
      magTargetY = Math.max(-1, Math.min(1, relY)) * 8;
      if (hasQuickTo) {
        gsap.to(activeMagnet, { x: magTargetX, y: magTargetY, duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
      }
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    visible = false;
    root.classList.remove('is-visible');
  });

  document.addEventListener('pointerover', (e) => {
    const target = e.target && e.target.closest ? e.target : null;
    if (!target) return;

    const persona = target.closest(personaSelector);
    if (persona) {
      root.classList.add('is-persona');
      root.classList.remove('is-hover');
      return;
    }

    const interactive = target.closest(interactiveSelector);
    if (interactive) {
      root.classList.add('is-hover');
      root.classList.remove('is-persona');
    }

    const magnet = target.closest(magneticSelector);
    if (magnet && magnet !== activeMagnet) {
      if (activeMagnet) {
        gsap.to(activeMagnet, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' });
      }
      activeMagnet = magnet;
      magCurX = 0;
      magCurY = 0;
      magTargetX = 0;
      magTargetY = 0;
    }
  });

  document.addEventListener('pointerout', (e) => {
    const target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    const related = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget : null;

    if (target.closest(personaSelector) && (!related || !related.closest(personaSelector))) {
      root.classList.remove('is-persona');
    }

    if (target.closest(interactiveSelector) && (!related || !related.closest(interactiveSelector))) {
      root.classList.remove('is-hover');
    }

    if (activeMagnet && (!related || !related.closest(magneticSelector) || related.closest(magneticSelector) !== activeMagnet)) {
      const prev = activeMagnet;
      activeMagnet = null;
      magTargetX = 0;
      magTargetY = 0;
      gsap.to(prev, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
    }
  });

  document.addEventListener('pointerdown', () => {
    if (document.body.id === 'home') {
      root.classList.add('is-pressed');
    }
  });

  document.addEventListener('pointerup', () => {
    root.classList.remove('is-pressed');
  });
}
