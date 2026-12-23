/**
 * Opens and closes a panel with a button, such as a menu button on small screens.
 *
 * Markup:
 *   <button data-rac-disclosure aria-controls="nav-toggle-menu" aria-expanded="false" aria-label="Menu">…</button>
 *   <ul id="nav-toggle-menu" class="closed">…</ul>
 *
 * 1. The button's `aria-expanded` attribute and the panel's `.open`/`.closed` classes are
 *    changed together. All other styles come from CSS.
 * 2. An open panel closes on Esc, on a click or focus outside of it, and at the large breakpoint. 
 *    Esc also returns focus to the button.
 * 3. An open panel closes when a link in it goes to a section of the same page.
 *
 * Based on https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
 */
const TOGGLE = '[data-rac-disclosure]';
const LARGE_SCREEN = '(min-width: 64em)'; // matches $break-lg

const getPanel = (toggle) => document.getElementById(toggle.getAttribute('aria-controls'));

const isOpen = (toggle) => toggle.getAttribute('aria-expanded') === 'true';

const getOpenToggles = () => Array.from(document.querySelectorAll(TOGGLE)).filter(isOpen);

const setOpen = (toggle, open) => {
  const panel = getPanel(toggle);
  if (!panel) {
    return;
  }
  toggle.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('open', open);
  panel.classList.toggle('closed', !open);
};

const closeIfOutside = (target) => {
  getOpenToggles().forEach((toggle) => {
    const panel = getPanel(toggle);
    if (!toggle.contains(target) && !(panel && panel.contains(target))) {
      setOpen(toggle, false);
    }
  });
};

document.addEventListener('click', (event) => {
  const toggle = event.target.closest(TOGGLE);
  if (toggle) {
    setOpen(toggle, !isOpen(toggle));
  }
  closeIfOutside(event.target);
  if (event.target.closest('a[href^="#"]')) {
    getOpenToggles().forEach((openToggle) => setOpen(openToggle, false));
  }
});

document.addEventListener('focusin', (event) => closeIfOutside(event.target));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }
  getOpenToggles().forEach((toggle) => {
    const panel = getPanel(toggle);
    if (panel && panel.querySelector('[aria-expanded="true"]')) {
      return;
    }
    setOpen(toggle, false);
    toggle.focus();
  });
}, true);

window.matchMedia(LARGE_SCREEN).addEventListener('change', () => {
  getOpenToggles().forEach((toggle) => setOpen(toggle, false));
});
