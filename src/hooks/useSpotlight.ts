import type { MouseEvent } from 'react';

/** Sets --mx / --my on the hovered element so `.spotlight` gradients follow the cursor. */
export function spotlightHandler(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}
