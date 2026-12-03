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
})();
