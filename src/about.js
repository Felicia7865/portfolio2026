// Sticky notes: click/tap/Enter brings one forward; Escape or an outside click puts it back.
const notes = document.querySelectorAll('.note');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const select = (target) => {
  notes.forEach((note) => note.setAttribute('aria-pressed', String(note === target)));
};

const resetTilt = (img) => {
  img.style.removeProperty('--rx');
  img.style.removeProperty('--ry');
};

notes.forEach((note) => {
  const img = note.querySelector('img');

  note.addEventListener('click', () => {
    select(note.getAttribute('aria-pressed') === 'true' ? null : note);
  });

  // Pointer tilt, mouse only
  note.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
    const box = note.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    img.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    img.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
  });

  note.addEventListener('pointerleave', () => resetTilt(img));
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.note')) select(null);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') select(null);
});
