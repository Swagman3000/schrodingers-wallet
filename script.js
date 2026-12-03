/* ==========================================================================
   Schrödinger's Wallet ($WALLET) — Touch & Keyboard Hover Support
   ========================================================================== */

(() => {
  'use strict';

  const hitbox = document.getElementById('wallet-hitbox');
  if (!hitbox) return;

  // Desktop hover is handled natively in CSS (.wallet-hitbox:hover) for zero latency.
  // Add tap toggle for touchscreens and Enter/Space for keyboard accessibility.
  hitbox.addEventListener('click', (e) => {
    if (e.pointerType === 'touch' || e.detail === 0) {
      hitbox.classList.toggle('is-hidden');
    }
  });

  hitbox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      hitbox.classList.toggle('is-hidden');
    }
  });

  hitbox.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      hitbox.classList.remove('is-hidden');
    }
  });

  // Click-to-copy Contract Address pill
  const caPill = document.getElementById('ca-pill');
  const caStatus = document.getElementById('ca-status');
  if (caPill && caStatus) {
    let resetTimer = null;
    caPill.addEventListener('click', async () => {
      const ca = caPill.dataset.ca || '';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(ca);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = ca;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          document.body.removeChild(tmp);
        }
      } catch (_) {
        // Ignore clipboard errors gracefully
      }

      caPill.classList.add('copied');
      caStatus.textContent = 'COPIED!';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        caPill.classList.remove('copied');
        caStatus.textContent = 'COPY';
      }, 1800);
    });
  }
})();
