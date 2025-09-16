// DOM helper utilities

export function createElement(tag, options = {}) {
  const el = document.createElement(tag);
  if (options.className) el.className = options.className;
  if (options.textContent) el.textContent = options.textContent;
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) =>
      el.setAttribute(key, value)
    );
  }
  return el;
}
