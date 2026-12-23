/**
 * Starts Micromodal, which opens and closes modals. Load vendors/micromodal.min.js too.
 *
 * Markup:
 *   <button data-micromodal-trigger="modal-name">…</button>
 *   <div id="modal-name" class="modal__overlay" aria-hidden="true">…</div>
 *
 * 1. Stops the page behind an open modal from scrolling.
 *
 * See https://micromodal.vercel.app/
 */
document.addEventListener('DOMContentLoaded', () => {
  MicroModal.init({ disableScroll: true }); /* 1 */
});
