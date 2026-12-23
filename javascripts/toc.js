/**
 * Builds a table of contents from the headings on a page. Can also highlight the current section's link.
 *
 * Markup:
 *   <div class="toc toc--orange" id="toc-link-group" data-rac-toc></div>
 *
 * 1. Links to each `h2` that has an `id`. To link to other headings, set `data-rac-toc-headings` to a
 *    CSS selector, such as `#content h2`.
 * 2. If the element is a list, each link goes inside of a list item.
 * 3. If there are no headings to link to, the element and the button that opens it are removed.
 * 4. To highlight the current section's link, add `data-rac-toc-highlight`. As a user scrolls down, a
 *    section becomes current when its heading comes into view. As they scroll up, the section before it
 *    becomes current when that heading goes out of view.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toc = document.querySelector('[data-rac-toc]');
  if (!toc) {
    return;
  }

  const selector = toc.getAttribute('data-rac-toc-headings') || 'h2';
  const headings = Array.from(document.querySelectorAll(selector)).filter((heading) => heading.id);
  if (!headings.length) {
    document.querySelectorAll(`[aria-controls="${toc.id}"]`).forEach((toggle) => toggle.remove());
    toc.remove();
    return;
  }

  const links = headings.map((heading) => {
    const link = document.createElement('a');
    link.className = 'toc__link-item';
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent;
    return link;
  });

  links.forEach((link) => {
    if (toc.matches('ul, ol')) {
      const item = document.createElement('li');
      item.append(link);
      toc.append(item);
    } else {
      toc.append(link);
    }
  });

  if (!toc.hasAttribute('data-rac-toc-highlight')) {
    return;
  }

  const highlightCurrentLink = () => {
    const reached = headings.filter((heading) => heading.getBoundingClientRect().top <= window.innerHeight);
    const current = reached.length - 1;

    links.forEach((link, index) => {
      link.classList.toggle('active', index === current);
      if (index === current) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  window.addEventListener('scroll', highlightCurrentLink, { passive: true });
});
