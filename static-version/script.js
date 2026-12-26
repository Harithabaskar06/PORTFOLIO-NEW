const root = document.documentElement;
const themeButton = document.getElementById('theme');
const inspectButton = document.getElementById('inspect');
const readout = document.getElementById('readout');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? 'Light' : 'Dark';
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}
setTheme(root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
});

// Inspect mode: outlines the layout and describes the element under the pointer.
let target = null;
function clearTarget() {
  target?.classList.remove('target');
  target = null;
  readout.hidden = true;
}
function setInspect(on) {
  document.body.classList.toggle('inspect', on);
  inspectButton.setAttribute('aria-pressed', String(on));
  if (!on) clearTarget();
}
inspectButton.addEventListener('click', () => setInspect(!document.body.classList.contains('inspect')));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setInspect(false); });
addEventListener('pointermove', (e) => {
  if (!document.body.classList.contains('inspect')) return;
  const el = e.target instanceof Element && e.target.closest('main *');
  if (!el) return clearTarget();
  if (el !== target) {
    clearTarget();
    target = el;
    el.classList.add('target');
    const box = el.getBoundingClientRect();
    const css = getComputedStyle(el);
    readout.textContent = `<${el.localName}>  ${Math.round(box.width)} × ${Math.round(box.height)}\n${css.display}, ${Math.round(parseFloat(css.fontSize))}px text`;
    readout.hidden = false;
  }
  const x = Math.min(e.clientX + 16, innerWidth - readout.offsetWidth - 8);
  const y = Math.min(e.clientY + 16, innerHeight - readout.offsetHeight - 8);
  readout.style.transform = `translate(${Math.max(8, x)}px, ${Math.max(8, y)}px)`;
});
